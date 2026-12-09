import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import {
  QrModalOverlay,
  QrModalCard,
  QrHandle,
  QrModalClose,
  QrHeader,
  QrEyebrow,
  QrModalTitle,
  QrModalSubtitle,
  QrImageFrame,
  QrImage,
  QrSkeleton,
  QrStatus,
  QrActions,
  QrOutlineButton,
  QrDarkButton,
  QrConfirmButton,
  QrHint,
  QrTextButton,
} from "../ui/Cart";
import { X, Download, Share2, QrCode, RefreshCw } from "lucide-react";
import { showAlert, showConfirm } from "../../services/alerts";
import { useQr } from "../../hooks/useQr";
import { useQrSessionStore } from "../store/qrSessionStore";
import { watchQrPayment } from "../../services/SocketIOConnection";
import { useLeaveGuard } from "../../hooks/useLeaveGuard";

// ── Convierte el base64 del QR a un File real, necesario tanto para
// la descarga como para navigator.share (que exige File, no data URL). ──
const base64ToFile = (base64, filename) => {
  const byteChars = atob(base64);
  const byteNumbers = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) {
    byteNumbers[i] = byteChars.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "image/png" });
  return new File([blob], filename, { type: "image/png" });
};

// ── Deja solo dígitos y arma el número con código de Bolivia (591)
// para el link de wa.me, salvo que el usuario ya lo haya puesto. ──
const currency = (value) =>
  `Bs ${Number(value || 0).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const buildWhatsappNumber = (rawPhone) => {
  const digits = (rawPhone || "").replace(/\D/g, "");
  if (!digits) return null;
  return digits.startsWith("591") ? digits : `591${digits}`;
};

export default function ModalQR({
  open,
  total,
  locationId,
  customerPhone,
  onConfirm,
  onSuccess,
  onClose,
}) {
  const { generateQr, checkQrStatus } = useQr();

  // Código de venta reservado: vive en un store, así que sobrevive
  // aunque el Cart se desmonte (ir al inventario y volver).
  const setReserved = useQrSessionStore((s) => s.setReserved);
  const clearReserved = useQrSessionStore((s) => s.clear);

  const [qrData, setQrData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const canShareFiles =
    typeof navigator !== "undefined" &&
    typeof navigator.canShare === "function";

  const generatingRef = useRef(false); // evita doble llamada (StrictMode / doble clic)
  const closingRef = useRef(false); // evita dos confirmaciones a la vez (X + atrás)

  const STATUS_MESSAGES = {
    C: "El pago todavía está en cola. Esperá unos segundos y volvé a intentar.",
    V: "El QR venció. Generá uno nuevo para continuar.",
    A: "Este QR fue anulado.",
    U: "Este QR ya fue procesado manualmente.",
  };

  // Verifica y confirma un QR concreto (sirve para el actual o para uno viejo ya pagado)
  const confirmingRef = useRef(false);

  const confirmPayment = async (qr) => {
    if (!qr || confirmingRef.current) return;
    confirmingRef.current = true;
    try {
      setIsProcessing(true);

      const status = await checkQrStatus(qr.id);

      if (status.status !== "P") {
        showAlert({
          tone: "neutral",
          title: "Pago no confirmado",
          message: STATUS_MESSAGES[status.status] || `Estado actual: ${status.description}`,
        });
        return;
      }

      if (Number(status.amount) !== Number(total)) {
        showAlert({
          tone: "danger",
          title: "Monto no coincide",
          message: "El monto verificado por el banco no coincide con el total de la venta.",
        });
        return;
      }

      const success = await onConfirm({
        codigoTransaccion: String(qr.id),
        reservedSaleCode: qr.code,
        qrData: qr,
      });

      if (!success) return;

      clearReserved();
      setQrData(null);

      await showAlert({ tone: "success", title: "¡Pago verificado!", message: "La venta quedó registrada." });
      onSuccess?.();
    } catch (err) {
      console.error(err);
      showAlert({
        tone: "danger",
        title: "No se pudo verificar el pago",
        message: err.message || "Ocurrió un error inesperado.",
      });
    } finally {
      confirmingRef.current = false;
      setIsProcessing(false);
    }
  };

  const handleConfirm = () => confirmPayment(qrData);

  // Genera (primera vez) o regenera (mismo código) el QR
  const requestQr = async () => {
    if (generatingRef.current) return;
    generatingRef.current = true;

    try {
      setIsGenerating(true);

      // getState() para leer el valor actual, no uno viejo capturado en el render
      const { reservedCode, locationId: reservedLocationId } =
        useQrSessionStore.getState();

      // Solo se reutiliza el código si es de la misma sucursal
      const codeToReuse =
        reservedLocationId === locationId ? reservedCode : null;

      const qr = await generateQr(Number(total), locationId, codeToReuse);
      setReserved(qr.code, locationId);
      setQrData(qr);
    } catch (err) {
      // El QR anterior ya estaba pagado: confirmamos la venta con ese QR
      if (err.status === 409 && err.data?.alreadyPaid) {
        await confirmPayment({
          id: err.data.qrId,
          code: useQrSessionStore.getState().reservedCode,
        });
        return;
      }

      // El código ya no existe en la base: la próxima vez pedimos uno nuevo
      if (err.status === 404) clearReserved();

      console.error(err);
      showAlert({
        tone: "danger",
        title: "No se pudo generar el QR",
        message: err.message || "Ocurrió un error inesperado.",
      });
    } finally {
      generatingRef.current = false;
      setIsGenerating(false);
    }
  };

  // Hook #1: generar QR al abrir
  const hasRequestedRef = useRef(false);

  useEffect(() => {
    if (!open) {
      hasRequestedRef.current = false;
      setQrData(null);
      setIsProcessing(false);
      setIsGenerating(false);
      return;
    }

    if (hasRequestedRef.current) return; // ya se generó en esta apertura
    hasRequestedRef.current = true;

    requestQr();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Hook #2: escuchar el aviso de pago del banco (vía socket)
  useEffect(() => {
    if (!open || !qrData?.id) return;
    return watchQrPayment(qrData.id, () => handleConfirm());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, qrData?.id]);

  // Hook #3: mostrar el botón "Verificar pago" 1 minuto después de generar el QR
  useEffect(() => {
    setShowVerify(false);
    if (!open || !qrData?.id) return;

    const timer = setTimeout(() => setShowVerify(true), 60 * 1000);
    return () => clearTimeout(timer);
  }, [open, qrData?.id]);

  // Hook #4: mientras el cobro está abierto no se puede salir por accidente
  // (botón atrás del celular/navegador, recargar o cerrar la pestaña).
  // El atrás pasa por el mismo cierre con confirmación que la X.
  const requestCloseRef = useRef(null);
  useLeaveGuard(open, () => requestCloseRef.current?.());

  // 👇 el return condicional recién ACÁ, después de TODOS los hooks
  if (!open) return null;

  /* Cerrar el cobro (X o atrás). Para no dejar "ventas fantasma":
     1. si el QR ya está pagado, se registra la venta en lugar de cerrar;
     2. si no, se pide confirmación (por defecto, seguir esperando). */
  const handleClose = async () => {
    if (isProcessing || isGenerating || closingRef.current) return;

    // sin QR generado no hay nada que perder
    if (!qrData?.id) {
      onClose?.();
      return;
    }

    closingRef.current = true;
    try {
      setIsProcessing(true);
      let paid = false;
      try {
        const status = await checkQrStatus(qrData.id);
        paid = status?.status === "P";
      } catch {
        // sin conexión con el banco: se pregunta igual
      }
      setIsProcessing(false);

      if (paid) {
        await showAlert({
          tone: "success",
          title: "El cliente ya pagó",
          message: "No cierres: se va a registrar la venta ahora.",
        });
        closingRef.current = false;
        await confirmPayment(qrData);
        return;
      }

      const isConfirmed = await showConfirm({
        tone: "warning",
        title: "¿Cancelar el cobro con QR?",
        message: (
          <>
            Si el cliente <strong>ya pagó</strong> o está pagando, la venta{" "}
            <strong>no se registrará</strong>. Confírmalo con el cliente antes de cancelar.
            <br />
            <br />
            El QR sigue activo 15 minutos: si el cliente lo paga después, vuelve a
            cobrar con QR esta misma venta y se registrará sola.
          </>
        ),
        confirmText: "Sí, cancelar cobro",
        cancelText: "Seguir esperando",
        focusCancel: true,
      });

      if (isConfirmed) {
        setQrData(null);
        onClose?.();
      }
    } finally {
      closingRef.current = false;
      setIsProcessing(false);
    }
  };
  requestCloseRef.current = handleClose;

  const handleDownload = () => {
    if (!qrData?.qrImage) return;
    const file = base64ToFile(
      qrData.qrImage,
      `qr-${qrData.saleCode || qrData.code || "pago"}.png`,
    );
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (!qrData?.qrImage) return;

    const file = base64ToFile(
      qrData.qrImage,
      `qr-${qrData.saleCode || qrData.code || "pago"}.png`,
    );
    const shareText = `Hola, aquí está tu QR de pago${qrData.code ? ` (venta ${qrData.saleCode || qrData.code})` : ""
      } por Bs ${Number(total || 0).toFixed(2)}`;

    if (canShareFiles && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: "QR de pago",
          text: shareText,
        });
        return;
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error(err);
      }
    }

    handleDownload();

    const waNumber = buildWhatsappNumber(customerPhone);
    const waUrl = waNumber
      ? `https://wa.me/${waNumber}?text=${encodeURIComponent(shareText)}`
      : `https://wa.me/?text=${encodeURIComponent(shareText)}`;

    window.open(waUrl, "_blank");

    showAlert({
      tone: "neutral",
      title: "QR descargado",
      message: "Se abrió WhatsApp y se descargó el QR — adjúntalo manualmente en el chat.",
    });
  };

  // En <body>: dentro del contenido de la página el z-index queda por debajo
  // de la barra superior y del menú lateral, y se podían tocar con el QR abierto.
  return createPortal(
    <QrModalOverlay>
      <QrModalCard
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-title"
        onClick={(e) => e.stopPropagation()}
      >
        <QrHandle aria-hidden="true" />

        <QrModalClose
          type="button"
          aria-label="Cerrar"
          onClick={handleClose}
          disabled={isProcessing || isGenerating}
        >
          <X size={18} />
        </QrModalClose>

        <QrHeader>
          <QrEyebrow>Pago con QR</QrEyebrow>
          <QrModalTitle id="qr-title">Escanea para pagar</QrModalTitle>
        </QrHeader>

        <QrModalSubtitle>{currency(total)}</QrModalSubtitle>

        {isGenerating ? (
          <QrImageFrame>
            <QrSkeleton>
              <QrCode size={56} strokeWidth={1.4} aria-hidden="true" />
              Generando QR...
            </QrSkeleton>
          </QrImageFrame>
        ) : qrData ? (
          <>
            <QrImageFrame>
              <QrImage
                src={`data:image/png;base64,${qrData.qrImage}`}
                alt="QR de pago"
              />
            </QrImageFrame>

            <QrStatus role="status">
              {isProcessing ? "Verificando pago..." : "Esperando confirmación del banco"}
            </QrStatus>

            <QrActions>
              <QrOutlineButton type="button" onClick={handleDownload}>
                <Download size={18} /> Descargar
              </QrOutlineButton>

              <QrDarkButton type="button" onClick={handleShare}>
                <Share2 size={18} /> Compartir
              </QrDarkButton>
            </QrActions>

            {showVerify && (
              <>
                <QrConfirmButton
                  type="button"
                  disabled={isProcessing}
                  onClick={handleConfirm}
                >
                  {isProcessing ? "Verificando..." : "Verificar pago"}
                </QrConfirmButton>
                <QrHint>
                  ¿El cliente ya pagó y no se confirmó solo? Verifícalo aquí.
                </QrHint>
              </>
            )}

            <QrTextButton
              type="button"
              onClick={requestQr}
              disabled={isProcessing || isGenerating}
            >
              <RefreshCw size={16} /> Generar nuevo QR
            </QrTextButton>
          </>
        ) : null}
      </QrModalCard>
    </QrModalOverlay>,
    document.body,
  );
}