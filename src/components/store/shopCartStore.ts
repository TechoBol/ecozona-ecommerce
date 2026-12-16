import { create } from "zustand";
import { persist } from "zustand/middleware";
import { track } from "../../utils/analytics";

/* ── Carrito del ecommerce ──
   Se guarda en el navegador para que no se pierda al recargar.
   Un pedido es de UNA sucursal. Si cambia, el carrito se conserva y al
   cargar el catálogo de la nueva se ajusta a su stock (syncWithCatalog).

   Al ajustarse se guardan avisos para mostrarlos en el carrito:
   - price: el precio cambió (también si empezó o terminó una oferta);
   - qty:   se bajó la cantidad al máximo disponible;
   - out:   se agotó. Queda en el carrito marcado como agotado y no cuenta
            en el total ni se cobra; si vuelve a haber stock, vuelve solo. */

export type ShopCartItem = {
  id: number;
  name: string;
  finalPrice: number;
  /* precio normal tachado, si está en oferta */
  listPrice?: number | null;
  imageUrl?: string | null;
  productCode?: string | null;
  brandName?: string | null;
  stock: number;
  quantity: number;
  soldOut?: boolean;
  /* marcas del último ajuste (se borran con dismissNotices) */
  prevPrice?: number | null;
  adjustedTo?: number | null;
};

export type CartNotice = {
  key: string;
  kind: "price" | "qty" | "out";
  productId: number;
  name: string;
  before?: number;
  after?: number;
};

type CatalogProduct = Record<string, any> & { id: number; name: string; finalPrice: number; stock: number };

interface ShopCartState {
  locationId: number | null;
  items: ShopCartItem[];
  notices: CartNotice[];
  /* QR abierto: el carrito queda congelado (no se ajusta con el catálogo).
     Si no, al bajar el stock por ESTA compra el producto se marcaba agotado,
     cambiaba el total y el QR, en pleno pago. No se guarda en el navegador. */
  paying: boolean;
  setPaying: (paying: boolean) => void;

  /* Devuelven false si no se pudo (sin stock / ya está en el máximo) */
  add: (product: CatalogProduct) => boolean;
  increase: (id: number) => boolean;
  decrease: (id: number) => void;
  remove: (id: number) => void;
  /* después de comprar: se quita lo comprado (ids); sin ids, lo disponible */
  clearPurchased: (ids?: number[]) => void;
  clear: () => void;

  bindLocation: (locationId: number) => void;
  /* Devuelve cuántos productos cambiaron */
  syncWithCatalog: (products: CatalogProduct[]) => number;
  dismissNotices: () => void;
}

const pick = (p: CatalogProduct) => ({
  id: p.id,
  name: p.name,
  finalPrice: Number(p.finalPrice) || 0,
  listPrice: p.listPrice != null ? Number(p.listPrice) : null,
  imageUrl: p.imageUrl ?? null,
  productCode: p.productCode ?? null,
  brandName: p.brandName ?? null,
  stock: Math.max(0, Number(p.stock) || 0),
});

export const useShopCartStore = create<ShopCartState>()(
  persist(
    (set, get) => ({
      locationId: null,
      items: [],
      notices: [],
      paying: false,
      setPaying: (paying) => set({ paying }),

      add: (product) => {
        const data = pick(product);
        if (data.stock <= 0) return false;
        const existing = get().items.find((i) => i.id === data.id);
        if (existing && !existing.soldOut) return get().increase(data.id);
        set((s) => ({
          items: existing
            ? s.items.map((i) => (i.id === data.id ? { ...data, quantity: 1 } : i))
            : [...s.items, { ...data, quantity: 1 }],
        }));
        track("Agregar al carrito", { producto: data.name });
        return true;
      },

      increase: (id) => {
        const item = get().items.find((i) => i.id === id);
        if (!item || item.soldOut || item.quantity >= item.stock) return false;
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1, adjustedTo: null } : i)),
        }));
        return true;
      },

      decrease: (id) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1, adjustedTo: null } : i))
            .filter((i) => i.quantity > 0),
        })),

      remove: (id) =>
        set((s) => ({
          items: s.items.filter((i) => i.id !== id),
          notices: s.notices.filter((n) => n.productId !== id),
        })),

      clearPurchased: (ids) =>
        set((s) => {
          const bought = ids ? new Set(ids) : null;
          return {
            items: s.items.filter((i) => (bought ? !bought.has(i.id) : i.soldOut)),
            notices: [],
          };
        }),
      clear: () => set({ items: [], notices: [] }),

      bindLocation: (locationId) => {
        if (get().locationId === locationId) return;
        set({ locationId });
      },

      syncWithCatalog: (products) => {
        if (get().paying) return 0;
        const byId = new Map(products.map((p) => [p.id, pick(p)]));
        const notices: CartNotice[] = [];

        const items = get().items.map((item) => {
          const fresh = byId.get(item.id);
          // ya no existe o se agotó: queda marcado (no se cobra)
          if (!fresh || fresh.stock <= 0) {
            if (!item.soldOut) notices.push({ key: `out-${item.id}`, kind: "out", productId: item.id, name: item.name });
            return { ...item, ...(fresh ?? {}), stock: 0, soldOut: true };
          }

          const next: ShopCartItem = { ...item, ...fresh, soldOut: false };
          if (item.soldOut) next.quantity = Math.min(item.quantity, fresh.stock);

          if (Math.abs(fresh.finalPrice - item.finalPrice) > 0.004) {
            next.prevPrice = item.finalPrice;
            notices.push({
              key: `price-${item.id}`,
              kind: "price",
              productId: item.id,
              name: fresh.name,
              before: item.finalPrice,
              after: fresh.finalPrice,
            });
          }
          if (next.quantity > fresh.stock) {
            next.quantity = fresh.stock;
            next.adjustedTo = fresh.stock;
            notices.push({ key: `qty-${item.id}`, kind: "qty", productId: item.id, name: fresh.name, after: fresh.stock });
          }
          return next;
        });

        if (!notices.length) {
          // datos al día (foto, stock) sin avisos
          set({ items });
          return 0;
        }

        set((s) => {
          const merged = new Map(s.notices.map((n) => [n.key, n]));
          notices.forEach((n) => merged.set(n.key, n));
          return { items, notices: [...merged.values()] };
        });
        return notices.length;
      },

      dismissNotices: () =>
        set((s) => ({
          notices: [],
          items: s.items.map((i) => ({ ...i, prevPrice: null, adjustedTo: null })),
        })),
    }),
    {
      name: "ecozona-shop-cart",
      partialize: ({ paying: _paying, ...rest }) => rest,
    },
  ),
);

/* Lo que se cobra: sin lo agotado */
export const availableItems = (items: ShopCartItem[]) => items.filter((i) => !i.soldOut);

export const cartUnits = (items: ShopCartItem[]) =>
  availableItems(items).reduce((acc, i) => acc + i.quantity, 0);

export const cartTotal = (items: ShopCartItem[]) =>
  Math.round(availableItems(items).reduce((acc, i) => acc + i.finalPrice * i.quantity, 0) * 100) / 100;
