import { cerrarSesion } from "./CerrarSesion";

export const createSaleService = async (data: any, token: string) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_DOMAIN}/sale/create-sale`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-access-token": token,
      },
      body: JSON.stringify(data),
    },
  );

  if (response.status === 401) {
    cerrarSesion();
  }

  if (!response.ok) {
    // Antes: throw new Error("No se pudo realizar la venta") — genérico,
    // ignoraba el mensaje real que ya manda tu backend (ej. "insufficient stock").
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || "No se pudo realizar la venta");
  }

  return response.json();
};

export const createPublicSaleService = async (data: any, publicToken: string) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_DOMAIN}/salePublic/create-sale`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-access-token": publicToken,
      },
      body: JSON.stringify(data),
    },
  );

  // Sin cerrarSesion(): en la vista pública no hay sesión que cerrar
  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || "No se pudo realizar la venta");
  }

  return response.json();
};