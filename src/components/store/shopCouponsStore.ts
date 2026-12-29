import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getMyCoupons, redeemCouponCode, scratchMyCoupon, type ShopCoupon } from "../../services/shopService";
import { useShopAuthStore } from "./shopAuthStore";

/* ── Cupones de la cuenta ──
   La lista viene del backend (que también crea las raspaditas nuevas de la
   cuenta). Solo se guarda en el navegador cuál cupón eligió para el carrito y
   qué avisos ya cerró. */

interface CouponsState {
  coupons: ShopCoupon[];
  loaded: boolean;
  loading: boolean;
  /* cupón elegido para la próxima compra */
  selectedId: number | null;
  /* avisos de raspadita ya cerrados (id del cupón o "c<campaña>" sin sesión) */
  dismissed: string[];
  load: () => Promise<void>;
  scratch: (id: number) => Promise<ShopCoupon>;
  redeem: (code: string) => Promise<ShopCoupon>;
  select: (id: number | null) => void;
  dismiss: (key: string) => void;
  reset: () => void;
}

const upsert = (list: ShopCoupon[], coupon: ShopCoupon) =>
  list.some((c) => c.id === coupon.id) ? list.map((c) => (c.id === coupon.id ? coupon : c)) : [coupon, ...list];

export const useShopCouponsStore = create<CouponsState>()(
  persist(
    (set, get) => ({
      coupons: [],
      loaded: false,
      loading: false,
      selectedId: null,
      dismissed: [],

      load: async () => {
        if (!useShopAuthStore.getState().token || get().loading) return;
        set({ loading: true });
        try {
          const coupons = await getMyCoupons();
          const selected = coupons.find((c) => c.id === get().selectedId && c.status === "available");
          set({ coupons, loaded: true, selectedId: selected ? selected.id : null });
        } catch {
          // se reintenta la próxima vez
        } finally {
          set({ loading: false });
        }
      },

      scratch: async (id) => {
        const coupon = await scratchMyCoupon(id);
        set((s) => ({ coupons: upsert(s.coupons, coupon) }));
        return coupon;
      },

      redeem: async (code) => {
        const coupon = await redeemCouponCode(code);
        set((s) => ({ coupons: upsert(s.coupons, coupon) }));
        return coupon;
      },

      select: (id) => set({ selectedId: id }),
      dismiss: (key) => set((s) => ({ dismissed: [...s.dismissed.filter((k) => k !== key), key].slice(-50) })),
      reset: () => set({ coupons: [], loaded: false, selectedId: null }),
    }),
    {
      name: "ecozona-shop-coupons",
      partialize: (s) => ({ selectedId: s.selectedId, dismissed: s.dismissed }),
    },
  ),
);

export const availableCoupons = (list: ShopCoupon[]) => list.filter((c) => c.status === "available");
export const pendingScratches = (list: ShopCoupon[]) => list.filter((c) => c.status === "scratch");
