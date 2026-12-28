import { toast } from "../services/alerts";
import { currency, displayName } from "./publicStore";
import { productPath } from "./shopCatalog";

/* Dirección de los links que se comparten, desde el .env:
   - VITE_SHARE_URL: en local, el backend (http://<tu IP>:3000), que es el que
     arma la tarjeta con foto; así se prueba con el celular en la misma red.
   - sin la variable (producción): la dirección donde está abierta la tienda. */
const SHARE_URL = String(import.meta.env.VITE_SHARE_URL || "").trim().replace(/\/+$/, "");

/* En el celular abre el menú de compartir del teléfono (WhatsApp, Facebook…);
   en la computadora copia el link.
   Se comparte SOLO el link: si se manda también un texto, WhatsApp a veces se
   queda con el texto y el link no llega o no sale como tarjeta. La tarjeta
   (foto, nombre y precio) la arma el backend: ver shopShare.controller.ts */
export const productShareUrl = (product) => `${SHARE_URL || window.location.origin}${productPath(product)}`;

/* Mensaje ya escrito para WhatsApp. El link va solo y al final: WhatsApp arma
   la tarjeta (foto, nombre y precio) con el link del mensaje. */
export const whatsappShareLink = (product) => {
  const price = product.onOffer && product.listPrice
    ? `${currency(product.finalPrice)} (antes ${currency(product.listPrice)})`
    : currency(product.finalPrice);
  const text = [
    "Mira este producto de EcoZona:",
    `${displayName(product.name)} a ${price}`,
    "",
    productShareUrl(product),
  ].join("\n");
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
};

export const shareProduct = async (product) => {
  const url = productShareUrl(product);
  if (navigator.share) {
    try {
      await navigator.share({ url });
    } catch {
      // la persona cerró el menú: nada que hacer
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    toast({ message: "Link copiado. Pégalo en WhatsApp o donde quieras compartirlo", tone: "success" });
  } catch {
    toast({ message: `No se pudo copiar el link: ${url}`, tone: "warning", duration: 6000 });
  }
};
