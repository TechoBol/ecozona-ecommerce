import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addMyFavorite, mergeMyFavorites, removeMyFavorite } from "../../services/shopService";
import { useShopAuthStore } from "./shopAuthStore";
import { errorToast } from "../../services/toasts";

/* ── Favoritos de la tienda ──
   Sin sesión: se guardan en el navegador. Con sesión: en la cuenta (se ven
   en cualquier dispositivo). Al iniciar sesión, los del navegador se suman
   a la cuenta (syncWithAccount). */

interface FavoritesState {
  ids: number[];
  /* id de la cuenta con la que se sincronizó por última vez */
  syncedAccountId: number | null;
  toggle: (productId: number) => void;
  syncWithAccount: (accountId: number) => Promise<void>;
  resetAfterLogout: () => void;
}

export const useShopFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      syncedAccountId: null,

      toggle: (productId) => {
        const had = get().ids.includes(productId);
        set((s) => ({ ids: had ? s.ids.filter((id) => id !== productId) : [productId, ...s.ids] }));

        if (!useShopAuthStore.getState().token) return;
        (had ? removeMyFavorite(productId) : addMyFavorite(productId)).catch((err) => {
          // no se guardó en la cuenta: se deshace
          set((s) => ({ ids: had ? [productId, ...s.ids] : s.ids.filter((id) => id !== productId) }));
          errorToast(err?.message || "No se pudo guardar el favorito");
        });
      },

      syncWithAccount: async (accountId) => {
        try {
          const ids = await mergeMyFavorites(get().ids);
          set({ ids, syncedAccountId: accountId });
        } catch {
          // se reintenta la próxima vez que cargue la tienda
        }
      },

      // al cerrar sesión los favoritos de la cuenta no quedan en el navegador
      resetAfterLogout: () => set({ ids: [], syncedAccountId: null }),
    }),
    { name: "ecozona-shop-favorites" },
  ),
);
