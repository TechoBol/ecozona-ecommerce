/* ── Ayudantes de la tienda para clientes ──
   Todo lo que depende de la forma de los productos públicos está acá,
   así si el backend cambia un nombre de campo se corrige en un solo lugar. */

/* Desde cuántas unidades se avisa "Últimas unidades" */
export const LOW_STOCK_LIMIT = 3;

export type StockLevel = "ok" | "low" | "out";

/* Stock disponible de un producto público (nunca se muestra al cliente) */
export const getStock = (product: any): number => {
  const raw =
    product?.stock ??
    product?.inventories?.[0]?.quantity ??
    0;
  const value = Number(raw);
  return Number.isFinite(value) ? value : 0;
};

/* El cliente solo ve avisos: "Últimas unidades" o "Agotado" */
export const getStockLevel = (product: any): StockLevel => {
  const stock = getStock(product);
  if (stock <= 0) return "out";
  if (stock <= LOW_STOCK_LIMIT) return "low";
  return "ok";
};

/* Sucursal donde el cliente recoge (la del link público) */
export const getLocationId = (product: any): number | undefined =>
  product?.locationId ??
  product?.location?.id ??
  product?.inventories?.[0]?.locationId ??
  undefined;

/* El token del link público es un JWT que ya trae la sucursal del vendedor
   ({ sellerId, locationId, publicLinkId, ... }). Solo se lee, no se valida:
   la validación la hace el backend. */
export const getTokenPayload = (token?: string | null): any => {
  try {
    const part = (token || "").split(".")[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const json = decodeURIComponent(
      Array.from(atob(padded), (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join(""),
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
};

export const getTokenLocationId = (token?: string | null): number | undefined => {
  const id = Number(getTokenPayload(token)?.locationId);
  return Number.isFinite(id) && id > 0 ? id : undefined;
};

export const getStoreName = (product: any): string | null =>
  product?.locationName ??
  product?.location?.name ??
  product?.inventories?.[0]?.location?.name ??
  null;

export const currency = (value: number | string | null | undefined): string =>
  `Bs. ${Number(value || 0).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const unitsLabel = (count: number): string =>
  `${count} ${count === 1 ? "producto" : "productos"}`;

/* Descarga un Blob (recibo PDF) con un nombre */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

/* base64 (imagen del QR) → File, para guardarlo en la galería */
export const base64ToFile = (base64: string, filename: string): File => {
  const chars = atob(base64);
  const bytes = new Uint8Array(chars.length);
  for (let i = 0; i < chars.length; i++) bytes[i] = chars.charCodeAt(i);
  return new File([bytes], filename, { type: "image/png" });
};

/* Los nombres llegan EN MAYÚSCULAS desde el sistema: en la tienda se leen
   mejor en tipo oración ("Vaso de cristal con tapa"). Las medidas como
   "4.5X30" quedan como están. */
export const displayName = (name: string | null | undefined): string => {
  const text = String(name ?? "").trim().replace(/\s+/g, " ");
  if (!text || text !== text.toUpperCase()) return text;
  const lower = text
    .split(" ")
    .map((word) => (/\d/.test(word) ? word.toLowerCase().replace(/(\d)x(\d)/g, "$1×$2") : word.toLowerCase()))
    .join(" ");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
};

/* "ECOCRISTAL" → "Ecocristal" (líneas y marcas) */
export const displayLabel = (name: string | null | undefined): string => {
  const text = String(name ?? "").trim();
  if (!text || text !== text.toUpperCase()) return text;
  return text.charAt(0) + text.slice(1).toLowerCase();
};
