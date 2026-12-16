import { create } from "zustand";

interface Product {
  id: number;
  name: string;
  finalPrice: number;
  quantity?: number;
  code?: string;
  image?: string;
  locationId?: number;
  inventories?: { locationId: number; quantity: number }[];
  lineId?: string;
}

interface CartState {
  cartItems: Product[];

  addToCart: (product: Product, locationId?: number) => void;
  addToCartWithQuantity: (
    product: Product,
    quantity: number,
    locationId?: number,
  ) => void;
  removeItem: (id: number, locationId?: number) => void;
  increaseQty: (id: number, locationId?: number) => boolean;
  decreaseQty: (id: number, locationId?: number) => void;
  updateQuantity: (
    id: number,
    locationId: number | undefined,
    quantity: number,
  ) => void;
  changeLocation: (
    id: number,
    oldLocationId: number | undefined,
    newLocationId: number,
  ) => void;
  getTotal: () => number;
  clearCart: () => void;
}

const getStockFor = (product: Product, locationId?: number) => {
  if (locationId == null) return Infinity;
  return (
    product.inventories?.find((inv) => inv.locationId === locationId)
      ?.quantity ?? Infinity
  );
};

// misma fila = mismo producto Y misma salida
const sameRow = (p: Product, id: number, locationId?: number) =>
  p.id === id && p.locationId === locationId;

export const useCartStore = create<CartState>((set, get) => ({
  cartItems: [],

  addToCart: (product, locationId) =>
    set((state) => {
      const loc = locationId ?? product.locationId;
      const stock = getStockFor(product, loc);
      const exists = state.cartItems.find((p) => sameRow(p, product.id, loc));

      if (exists) {
        if ((exists.quantity || 1) >= stock) return state;
        return {
          cartItems: state.cartItems.map((p) =>
            sameRow(p, product.id, loc)
              ? { ...p, quantity: (p.quantity || 1) + 1 }
              : p,
          ),
        };
      }

      return {
        cartItems: [
          ...state.cartItems,
          {
            ...product,
            locationId: loc,
            quantity: 1,
            lineId: crypto.randomUUID(),
          },
        ],
      };
    }),

  addToCartWithQuantity: (product, quantity, locationId) =>
    set((state) => {
      const loc = locationId ?? product.locationId;
      const stock = getStockFor(product, loc);
      const exists = state.cartItems.find((p) => sameRow(p, product.id, loc));

      if (exists) {
        const newQty = Math.min((exists.quantity || 1) + quantity, stock);
        return {
          cartItems: state.cartItems.map((p) =>
            sameRow(p, product.id, loc) ? { ...p, quantity: newQty } : p,
          ),
        };
      }

      return {
        cartItems: [
          ...state.cartItems,
          {
            ...product,
            locationId: loc,
            quantity,
            lineId: crypto.randomUUID(),
          },
        ],
      };
    }),

  removeItem: (id, locationId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((p) => !sameRow(p, id, locationId)),
    })),

  increaseQty: (id, locationId) => {
    let blocked = false;

    set((state) => ({
      cartItems: state.cartItems.map((p) => {
        if (!sameRow(p, id, locationId)) return p;

        const stock = getStockFor(p, locationId);

        if ((p.quantity || 1) >= stock) {
          blocked = true;
          return p;
        }
        return { ...p, quantity: (p.quantity || 1) + 1 };
      }),
    }));

    return blocked;
  },

  decreaseQty: (id, locationId) =>
    set((state) => ({
      cartItems: state.cartItems.map((p) =>
        sameRow(p, id, locationId)
          ? { ...p, quantity: Math.max(1, (p.quantity || 1) - 1) }
          : p,
      ),
    })),

  updateQuantity: (id, locationId, quantity) =>
    set((state) => ({
      cartItems: state.cartItems.map((p) =>
        sameRow(p, id, locationId)
          ? { ...p, quantity: Math.max(0, quantity) }
          : p,
      ),
    })),

  // Se llama cuando el usuario cambia la "Salida" de una fila en el carrito
  changeLocation: (id, oldLocationId, newLocationId) =>
    set((state) => {
      const itemIndex = state.cartItems.findIndex((p) =>
        sameRow(p, id, oldLocationId),
      );
      if (itemIndex === -1) return state;
      const item = state.cartItems[itemIndex];

      const destination = state.cartItems.find((p) =>
        sameRow(p, id, newLocationId),
      );

      if (destination) {
        // ya existe una fila con ese producto en la nueva salida -> fusionar
        const stock = getStockFor(item, newLocationId);
        const mergedQty = Math.min(
          (destination.quantity || 1) + (item.quantity || 1),
          stock,
        );
        const newItems = state.cartItems
          .filter((_, idx) => idx !== itemIndex)
          .map((p) =>
            sameRow(p, id, newLocationId) ? { ...p, quantity: mergedQty } : p,
          );
        return { cartItems: newItems };
      }

      // no existe destino -> solo se mueve la fila a la nueva salida
      return {
        cartItems: state.cartItems.map((p, idx) =>
          idx === itemIndex ? { ...p, locationId: newLocationId } : p,
        ),
      };
    }),

  getTotal: () => {
    return get().cartItems.reduce((acc, item) => {
      return acc + item.finalPrice * (item.quantity || 1);
    }, 0);
  },

  clearCart: () => set({ cartItems: [] }),
}));
