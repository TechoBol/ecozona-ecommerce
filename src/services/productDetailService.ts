import { cerrarSesion } from "./CerrarSesion";

export const getProductDetailService = async (id: number, token: string) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_DOMAIN}/productDetail/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-access-token": token,
      },
    },
  );

  const resData = await response.json();
  if (resData.status === 401) {
    cerrarSesion();
  }
  if (!response.ok) {
    throw new Error(resData.message || "No se pudo cargar el producto");
  }

  return resData;
};

export const getPublicProductDetailService = async (
  id: number,
  publicToken: string,
) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_DOMAIN}/productDetailPublic/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-access-token": publicToken,
      },
    },
  );

  const resData = await response.json();
  // Sin cerrarSesion(): en la vista pública no hay sesión que cerrar
  if (!response.ok) {
    throw new Error(resData.message || "No se pudo cargar el producto");
  }

  return resData;
};