import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DeliveryQuote } from "../../services/shopService";

/* Sucursal del ecommerce y forma de entrega.
   Sucursal: la más cercana al cliente (o al punto de entrega) o la que eligió.
   Entrega: a domicilio (punto en el mapa + referencia) o retiro en tienda.
   Se recuerda entre visitas (localStorage). */

type SelectedLocation = { id: number; name: string };

export type DeliveryState = {
  type: "DELIVERY" | "PICKUP";
  point: { latitude: number; longitude: number } | null;
  address: string;
  quote: DeliveryQuote | null;
};

interface ShopState {
  location: SelectedLocation | null;
  /* true si la eligió el cliente: entonces no se vuelve a calcular la cercana */
  chosenByUser: boolean;
  setLocation: (location: SelectedLocation, chosenByUser?: boolean) => void;
  clearLocation: () => void;

  delivery: DeliveryState;
  setDelivery: (patch: Partial<DeliveryState>) => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      location: null,
      chosenByUser: false,
      setLocation: (location, chosenByUser = false) => set({ location, chosenByUser }),
      clearLocation: () => set({ location: null, chosenByUser: false }),

      delivery: { type: "DELIVERY", point: null, address: "", quote: null },
      setDelivery: (patch) => set((s) => ({ delivery: { ...s.delivery, ...patch } })),
    }),
    { name: "ecozona-shop-location" },
  ),
);
