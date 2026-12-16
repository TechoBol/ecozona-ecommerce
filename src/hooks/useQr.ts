import { useState } from "react";
import { useLoginStore } from "../components/store/loginStore";

/* publicToken: modo tienda pública. Usa las rutas /public-qr con el token
   del link (el cliente no tiene sesión de empleado) y el backend toma la
   sucursal del propio token. Sin él, es el QR del vendedor de siempre. */
export const useQr = (publicToken?: string | null) => {
  const { token: loginToken } = useLoginStore();
  const token = publicToken || loginToken;
  const base = `${import.meta.env.VITE_API_DOMAIN}/${publicToken ? "public-qr" : "qr"}`;
  const [loading, setLoading] = useState(false);

  const generateQr = async (
    amount: number,
    locationId?: number,
    code?: string | null,
    /* pedido completo (lo mismo que se manda a createSale): el servidor
       registra la venta apenas el banco confirma, aunque se cierre el cobro */
    order?: Record<string, unknown> | null,
  ) => {
    setLoading(true);
    try {
      const res = await fetch(`${base}/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        body: JSON.stringify({
          amount,
          locationId,
          ...(code ? { code } : {}),
          ...(order ? { order } : {}),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const error: any = new Error(data?.message || "No se pudo generar el QR");
        error.status = res.status; // para distinguir 404 / 409 en el modal
        error.data = data;
        throw error;
      }

      return res.json();
    } finally {
      setLoading(false);
    }
  };

  const checkQrStatus = async (qrId: number) => {
    const res = await fetch(
      `${base}/status/${qrId}`,
      { method: "GET", headers: { "x-access-token": token } },
    );

    if (!res.ok) {
      const err = await res.json().catch(() => null);
      throw new Error(err?.message || "No se pudo verificar el estado del QR");
    }

    return res.json();
  };

  return { generateQr, loading, checkQrStatus };
};
