import { createContext, useContext } from "react";

/* Lo que la tienda comparte con sus páginas (lo arma ShopLayout):
   sucursal, catálogo, ofertas, categorías, marcas, carrito y favoritos. */
export const ShopContext = createContext(null);

export const useShop = () => {
  const value = useContext(ShopContext);
  if (!value) throw new Error("useShop debe usarse dentro de ShopLayout");
  return value;
};
