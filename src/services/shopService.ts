/* ── Ecommerce: catálogo sin login (rutas /shop del backend) ── */
import { useShopAuthStore, type ShopAccount } from "../components/store/shopAuthStore";

const API = import.meta.env.VITE_API_DOMAIN;

/* Sesión opcional del cliente: si hay token se manda en cada pedido a /shop */
const sessionHeaders = (): Record<string, string> => {
  const token = useShopAuthStore.getState().token;
  return token ? { "x-shop-token": token } : {};
};

export type ShopLocation = {
  id: number;
  name: string;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  region?: { id: number; name: string } | null;
};

const getJson = async (path: string) => {
  const res = await fetch(`${API}/shop${path}`, { headers: sessionHeaders() });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // sesión vencida en una ruta de la cuenta: se cierra sola
    if (res.status === 401 && path.startsWith("/me")) useShopAuthStore.getState().logout();
    const error: any = new Error(data?.message || "Error de conexión");
    error.status = res.status;
    throw error;
  }
  return data;
};

export const getShopLocations = async (): Promise<ShopLocation[]> =>
  (await getJson("/locations")) || [];

export const getShopProducts = async (locationId: number): Promise<any[]> =>
  (await getJson(`/products?locationId=${encodeURIComponent(locationId)}`)) || [];

/* ── Compra (QR → venta → recibo) ──
   Sin token: el backend pone el vendedor "Ventas Online" y valida la
   sucursal. La venta solo se crea si el QR está pagado. */

export type ShopOrderLine = { productId: number; quantity: number };

const postJson = async (path: string, body: unknown) => {
  const res = await fetch(`${API}/shop${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...sessionHeaders() },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // misma forma que useQr: status y data para distinguir 404 / 409
    const error: any = new Error(data?.message || "Error de conexión");
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
};

/* { generateQr, checkQrStatus } que usa useQrPayment.
   El monto lo calcula el backend; expectedTotal es lo que vio el cliente. */
export type ShopDeliveryPayload =
  | { type: "DELIVERY"; latitude: number; longitude: number; address: string }
  | { type: "PICKUP" };

export const createShopQrApi = (
  locationId: number,
  products: ShopOrderLine[],
  expectedTotal: number,
  delivery: ShopDeliveryPayload,
  couponGrantId: number | null = null,
) => ({
  /* order: datos del cliente; con ellos el servidor registra la venta
     apenas el banco confirma, aunque el cliente cierre la página */
  generateQr: (_amount: number, _locationId?: number, code?: string | null, order?: Record<string, unknown> | null) =>
    postJson("/qr/generate", {
      locationId,
      products,
      expectedTotal,
      delivery,
      ...(couponGrantId ? { couponGrantId } : {}),
      ...(code ? { code } : {}),
      ...(order ? { order } : {}),
    }),

  checkQrStatus: async (qrId: number) => {
    const res = await fetch(`${API}/shop/qr/status/${qrId}?locationId=${encodeURIComponent(locationId)}`);
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.message || "No se pudo verificar el estado del QR");
    return data;
  },
});

export const createShopSale = (payload: Record<string, unknown>) => postJson("/sale/create-sale", payload);

/* Sube el PDF a una URL firmada (la que vino con la venta) */
export const putShopReceipt = async (file: File, url: string, contentType = "application/pdf") => {
  const res = await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": contentType } });
  if (!res.ok) throw new Error(`No se pudo subir el recibo (${res.status})`);
};

/* Respaldo para un backend que no devuelve receiptUpload con la venta:
   pide la URL con el número del QR pagado (no sirve en modo prueba). */
export const uploadShopReceipt = async (file: File, code: string, locationId: number, transaction: string, claim?: string | null) => {
  const { url, contentType } = await postJson("/upload-url", { code, locationId, transaction, claim });
  await putShopReceipt(file, url, contentType);
};

export type DeliveryZone = { upToKm: number; fee: number };
export type ShopConfig = { testMode: boolean; deliveryZones: DeliveryZone[]; maxDeliveryKm: number };

/* testMode: el backend local registra la compra sin QR (ver config/shop).
   deliveryZones: anillos de costo de envío (km en línea recta → Bs) */
export const getShopConfig = async (): Promise<ShopConfig> =>
  (await getJson("/config")) || { testMode: false, deliveryZones: [], maxDeliveryKm: 0 };

export type DeliveryQuote =
  | { covered: true; location: { id: number; name: string }; distanceKm: number; fee: number }
  | {
      covered: false;
      maxDeliveryKm: number;
      /* la sucursal no tiene ubicación cargada (no hace envíos) */
      noLocation?: boolean;
      nearest: { location: { id: number; name: string }; distanceKm: number } | null;
    };

/* Distancia y costo de envío a ese punto DESDE la sucursal del pedido
   (la que eligió el cliente: ahí está el stock). Sin locationId: la más
   cercana que llegue. */
export const getDeliveryQuote = (latitude: number, longitude: number, locationId?: number): Promise<DeliveryQuote> =>
  getJson(
    `/delivery-quote?lat=${latitude}&lng=${longitude}${locationId ? `&locationId=${encodeURIComponent(locationId)}` : ""}`,
  );

/* ── Cuenta del cliente: ingreso con código al correo + "Mis pedidos" ── */

// captcha: token de Cloudflare Turnstile (null si no está configurado)
export const requestLoginCode = (
  email: string,
  captcha: string | null = null,
): Promise<{ resendInSeconds: number; expiresInMinutes: number }> =>
  postJson("/auth/request-code", { email, ...(captcha ? { captcha } : {}) });

export const verifyLoginCode = (email: string, code: string): Promise<{ token: string; account: ShopAccount }> =>
  postJson("/auth/verify", { email, code });

export const getMyAccount = (): Promise<ShopAccount> => getJson("/me");

/* "Mi perfil": se guarda en el cliente (Customer) de la cuenta */
export type ShopProfile = { name: string; phone: string; document: string; businessName: string };

export const updateMyAccount = async (profile: ShopProfile): Promise<ShopAccount> => {
  const res = await fetch(`${API}/shop/me`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...sessionHeaders() },
    body: JSON.stringify(profile),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401) useShopAuthStore.getState().logout();
    const error: any = new Error(data?.message || "Error de conexión");
    error.status = res.status;
    error.field = data?.field;
    throw error;
  }
  return data;
};

export type ShopOrder = {
  id: number;
  code: string | null;
  date: string;
  status: "ACTIVE" | "CANCELLED";
  subtotal: number;
  discount: number;
  total: number;
  deliveryType: "DELIVERY" | "PICKUP" | null;
  deliveryFee: number;
  customerAddress: string | null;
  customerNote: string | null;
  hasReceipt: boolean;
  cancelReason: string | null;
  /** estado de la entrega (lo cambia el personal desde EcoZona) */
  fulfillmentStatus:
    | "PENDING"
    | "PREPARING"
    | "ON_THE_WAY"
    | "READY_FOR_PICKUP"
    | "DELIVERED"
    | "FAILED"
    | "CANCELLED"
    | null;
  fulfillmentUpdatedAt: string | null;
  fulfillmentEvents: { status: string; note: string | null; createdAt: string }[];
  location: { id: number; name: string };
  details: {
    id: number;
    quantity: number;
    price: number;
    product: { id: number; name: string; imageUrl: string | null; brandName: string | null };
  }[];
};

export const getMyOrders = (before?: number | null): Promise<{ orders: ShopOrder[]; nextBefore: number | null }> =>
  getJson(`/me/orders${before ? `?before=${encodeURIComponent(before)}` : ""}`);

export const getMyOrderReceiptUrl = async (id: number): Promise<string> =>
  (await getJson(`/me/orders/${encodeURIComponent(id)}/receipt`)).url;

/* ── Ofertas vigentes (página Ofertas y banners) ── */
export type ShopOffer = {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string | null;
  discountPercent: number;
  startsAt: string;
  endsAt: string;
  featured: boolean;
  productIds: number[];
};

export const getShopOffers = async (): Promise<ShopOffer[]> => (await getJson("/offers")) || [];

/* ── Favoritos de la cuenta (con sesión) ── */
const sendJson = async (method: string, path: string, body?: unknown) => {
  const res = await fetch(`${API}/shop${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...sessionHeaders() },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401) useShopAuthStore.getState().logout();
    throw new Error(data?.message || "Error de conexión");
  }
  return data;
};

export const mergeMyFavorites = async (productIds: number[]): Promise<number[]> =>
  (await sendJson("POST", "/me/favorites/merge", { productIds }))?.productIds ?? [];
export const addMyFavorite = (productId: number) => sendJson("PUT", `/me/favorites/${productId}`);
export const removeMyFavorite = (productId: number) => sendJson("DELETE", `/me/favorites/${productId}`);

/* ── Cupones (con cuenta) ──
   El premio de una raspadita lo sortea el backend al rasparla; aquí solo se
   muestra. El descuento también lo vuelve a calcular el backend al pagar. */
export type CouponKind = "PERCENT" | "AMOUNT" | "FREE_SHIPPING";
export type ShopCoupon = {
  id: number;
  status: "scratch" | "available" | "used" | "expired" | "empty";
  title: string;
  description: string | null;
  mode: "CODE" | "SCRATCH";
  code: string | null;
  kind: CouponKind | null;
  value: number | null;
  maxDiscount: number | null;
  label: string | null;
  minPurchase: number;
  categories: string[];
  expiresAt: string;
  usedAt: string | null;
};
export type CouponCampaign = { id: number; title: string; description: string | null; endsAt: string };

export const getMyCoupons = async (): Promise<ShopCoupon[]> => (await getJson("/me/coupons")) || [];
export const scratchMyCoupon = (id: number): Promise<ShopCoupon> => sendJson("POST", `/me/coupons/${id}/scratch`);
export const redeemCouponCode = (code: string): Promise<ShopCoupon> => sendJson("POST", "/me/coupons/redeem", { code });
export const getCouponCampaigns = async (): Promise<CouponCampaign[]> => (await getJson("/coupon-campaigns")) || [];
