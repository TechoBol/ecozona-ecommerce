import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ── Sesión del cliente del ecommerce (opcional) ──
   Ingreso con código al correo. El token va en x-shop-token y solo sirve
   para la tienda: no tiene nada que ver con la sesión del personal.
   account: correo + datos de su cliente (Customer / CustomerNit).
   loginOpen / profileOpen: los modales se abren desde cualquier pantalla. */

export type ShopAccount = {
  id: number;
  email: string;
  name?: string | null;
  phone?: string | null;
  document?: string | null;
  /* razón social del CI/NIT, si es distinta del nombre */
  businessName?: string | null;
};

interface ShopAuthState {
  token: string | null;
  account: ShopAccount | null;
  loginOpen: boolean;
  /* a dónde ir después de ingresar (ej. "/pedidos"); null = quedarse */
  afterLogin: string | null;
  profileOpen: boolean;
  /* cuenta nueva: hay que llenar los datos antes de seguir (no se cierra) */
  profileRequired: boolean;

  setSession: (token: string, account: ShopAccount) => void;
  setAccount: (account: ShopAccount) => void;
  logout: () => void;
  openLogin: (afterLogin?: string | null) => void;
  closeLogin: () => void;
  openProfile: (required?: boolean) => void;
  closeProfile: () => void;
}

export const useShopAuthStore = create<ShopAuthState>()(
  persist(
    (set) => ({
      token: null,
      account: null,
      loginOpen: false,
      afterLogin: null,
      profileOpen: false,
      profileRequired: false,

      setSession: (token, account) => set({ token, account }),
      setAccount: (account) => set({ account }),
      logout: () => set({ token: null, account: null, profileOpen: false, profileRequired: false }),
      openLogin: (afterLogin = null) => set({ loginOpen: true, afterLogin }),
      closeLogin: () => set({ loginOpen: false, afterLogin: null }),
      openProfile: (required = false) => set({ profileOpen: true, profileRequired: required }),
      closeProfile: () => set({ profileOpen: false, profileRequired: false }),
    }),
    {
      name: "ecozona-shop-session",
      partialize: ({ token, account }) => ({ token, account }),
    },
  ),
);
