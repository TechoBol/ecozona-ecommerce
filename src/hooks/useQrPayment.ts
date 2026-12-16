import { useCallback, useEffect, useRef, useState } from "react";
import { useQr } from "./useQr";
import { useQrSessionStore } from "../components/store/qrSessionStore";
import socket, { watchQrPayment } from "../services/SocketIOConnection";

/* ── Pago con QR para la tienda pública ──
   Misma lógica que ModalQR (generar, escuchar el socket del banco,
   verificar, confirmar), pero sin SweetAlert: devuelve el estado
   para que la hoja lo muestre con palabras del cliente.

   onConfirm recibe { codigoTransaccion, reservedSaleCode, qrClaim } y
   devuelve true si la venta se creó. Si devuelve false, el código reservado
   se mantiene: al reintentar, el backend avisa que el QR ya está pagado
   (409 alreadyPaid) y se confirma con ese mismo pago, sin cobrar dos veces.

   order: el pedido completo, que viaja con el QR. Así el SERVIDOR registra
   la venta apenas el banco confirma, aunque el cliente cierre la página o
   pierda el aviso al volver de la app del banco. Cuando el navegador llega
   después, createSale le devuelve esa misma venta (con qrClaim). */

export type QrPaymentStatus = "generating" | "waiting" | "checking" | "error";

type ConfirmArgs = {
  codigoTransaccion: string;
  reservedSaleCode?: string;
  /* prueba de que el QR es de este navegador (va en createSale) */
  qrClaim?: string | null;
};

type Options = {
  open: boolean;
  total: number;
  locationId?: number;
  /* token del link público: el cliente no tiene sesión de empleado */
  accessToken?: string | null;
  /* ecommerce: { generateQr, checkQrStatus } propios (rutas /shop, sin token) */
  qrApi?: Pick<ReturnType<typeof useQr>, "generateQr" | "checkQrStatus">;
  /* pedido (lo mismo que createSale, sin el pago) */
  order?: Record<string, unknown> | null;
  onConfirm: (args: ConfirmArgs) => Promise<boolean>;
};

const STATUS_MESSAGES: Record<string, string> = {
  C: "Tu pago todavía se está procesando. Espera unos segundos y vuelve a verificar.",
  V: "El QR venció. Genera uno nuevo para pagar.",
  A: "Este QR fue anulado. Genera uno nuevo para pagar.",
  U: "Este pago ya fue procesado.",
};

/* A los cuántos segundos aparece "¿Ya pagaste? Verificar pago" */
const VERIFY_AFTER_MS = 30 * 1000;

export function useQrPayment({ open, total, locationId, accessToken, qrApi, order, onConfirm }: Options) {
  const defaultApi = useQr(accessToken);
  const { generateQr, checkQrStatus } = qrApi ?? defaultApi;
  const setReserved = useQrSessionStore((s: any) => s.setReserved);
  const clearReserved = useQrSessionStore((s: any) => s.clear);

  const [qr, setQr] = useState<any>(null);
  const [status, setStatus] = useState<QrPaymentStatus>("generating");
  const [message, setMessage] = useState<string | null>(null);
  const [canVerify, setCanVerify] = useState(false);
  const [expired, setExpired] = useState(false);

  const generatingRef = useRef(false);
  const confirmingRef = useRef(false);
  const onConfirmRef = useRef(onConfirm);
  onConfirmRef.current = onConfirm;

  const fail = (text: string) => {
    setStatus("error");
    setMessage(text);
  };

  /* Verifica con el banco y, si está pagado, crea la venta */
  const confirmPayment = useCallback(
    async (target: any) => {
      if (!target || confirmingRef.current) return;
      confirmingRef.current = true;
      setStatus("checking");
      setMessage(null);

      try {
        const result = await checkQrStatus(target.id);

        if (result.status !== "P") {
          if (result.status === "V" || result.status === "A") setExpired(true);
          fail(STATUS_MESSAGES[result.status] || `Estado del pago: ${result.description}`);
          return;
        }

        // tolerancia de centavos (ver ModalQR): 38.699999… vs 38.70 del banco
        if (Math.abs(Number(result.amount) - Number(total)) > 0.01) {
          fail(
            "El monto pagado no coincide con el total del pedido. Acércate a la tienda con tu comprobante.",
          );
          return;
        }

        const ok = await onConfirmRef.current({
          codigoTransaccion: String(target.id),
          reservedSaleCode: target.code,
          qrClaim: target.claim ?? (useQrSessionStore as any).getState().claim ?? null,
        });

        if (!ok) {
          fail(
            "Tu pago se recibió pero no pudimos registrar el pedido. Toca \"Verificar pago\" para reintentar; no se te cobrará otra vez.",
          );
          setCanVerify(true);
          return;
        }

        clearReserved();
        setQr(null);
      } catch (err: any) {
        console.error(err);
        fail(err?.message || "No pudimos verificar el pago. Inténtalo otra vez.");
        setCanVerify(true);
      } finally {
        confirmingRef.current = false;
      }
    },
    [checkQrStatus, clearReserved, total],
  );

  /* Genera el QR (o lo regenera con el mismo código de venta reservado) */
  const requestQr = useCallback(async () => {
    if (generatingRef.current) return;
    generatingRef.current = true;
    setStatus("generating");
    setMessage(null);
    setExpired(false);
    setCanVerify(false);

    try {
      const { reservedCode, locationId: reservedLocationId } =
        (useQrSessionStore as any).getState();
      const codeToReuse = reservedLocationId === locationId ? reservedCode : null;

      const data = await generateQr(Number(total), locationId, codeToReuse, order ?? null);
      setReserved(data.code, locationId, data.claim ?? null);
      setQr(data);
      setStatus("waiting");
    } catch (err: any) {
      // El QR anterior ya estaba pagado: se confirma la venta con ese pago
      if (err?.status === 409 && err?.data?.alreadyPaid) {
        generatingRef.current = false;
        const session = (useQrSessionStore as any).getState();
        await confirmPayment({ id: err.data.qrId, code: session.reservedCode, claim: session.claim });
        return;
      }
      if (err?.status === 404) clearReserved();

      console.error(err);
      fail(err?.message || "No pudimos generar el QR. Inténtalo otra vez.");
      setExpired(true);
    } finally {
      generatingRef.current = false;
    }
  }, [generateQr, total, locationId, order, setReserved, clearReserved, confirmPayment]);

  /* Al abrir: generar. Al cerrar: limpiar (el código reservado se conserva) */
  const requestedRef = useRef(false);
  useEffect(() => {
    if (!open) {
      requestedRef.current = false;
      setQr(null);
      setStatus("generating");
      setMessage(null);
      setCanVerify(false);
      setExpired(false);
      return;
    }
    if (requestedRef.current) return;
    requestedRef.current = true;
    requestQr();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* El banco avisa por socket cuando el pago entra */
  useEffect(() => {
    if (!open || !qr?.id) return;

    return watchQrPayment(qr.id, () => confirmPayment(qr));
  }, [open, qr, confirmPayment]);

  /* Respaldo: el aviso se pierde si el celular cortó la conexión mientras el
     cliente pagaba en la app del banco. Al volver a la página se pregunta una
     vez en silencio; si ya está pagado, se confirma. Si no, queda el botón
     "Verificar pago". */
  useEffect(() => {
    if (!open || !qr?.id) return;
    let stopped = false;
    const check = async () => {
      if (stopped || confirmingRef.current || document.visibilityState !== "visible") return;
      try {
        const result = await checkQrStatus(qr.id);
        if (!stopped && result?.status === "P") confirmPayment(qr);
      } catch {
        // sin conexión: se reintenta en la próxima vuelta
      }
    };
    document.addEventListener("visibilitychange", check);
    // volvió la conexión (señal cortada): el aviso del banco pudo perderse
    socket.on("connect", check);
    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", check);
      socket.off("connect", check);
    };
  }, [open, qr, checkQrStatus, confirmPayment]);

  /* Si el aviso no llega, se ofrece verificar a mano */
  useEffect(() => {
    if (!open || !qr?.id) return;
    const timer = setTimeout(() => setCanVerify(true), VERIFY_AFTER_MS);
    return () => clearTimeout(timer);
  }, [open, qr?.id]);

  const verify = () => confirmPayment(qr);

  return {
    qr,
    status,
    message,
    canVerify: canVerify && !!qr,
    expired,
    busy: status === "generating" || status === "checking",
    verify,
    regenerate: requestQr,
  };
}

export default useQrPayment;
