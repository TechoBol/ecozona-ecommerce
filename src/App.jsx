import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { mutate } from "swr";
import { GlobalStyle } from "./components/ui/GlobalStyle";
import AlertHost from "./components/ui/AlertHost";
import { useLoginStore } from "./components/store/loginStore";
import { usePublicInventoryStore } from "./components/store/publicInventoryStore";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import ErrorBoundary from "./components/guards/ErrorBoundary";
import { cerrarSesion } from "./services/CerrarSesion";
import socket, { syncSocketConnection } from "./services/SocketIOConnection";

/* Cada pantalla se descarga recién cuando se abre: la tienda pública ya no
   baja todo el panel de administración. */
const ShopLayout = lazy(() => import("./components/shop/ShopLayout"));
const ShopHome = lazy(() => import("./pages/shop/ShopHome"));
const ShopStore = lazy(() => import("./pages/shop/ShopStore"));
const ShopOffers = lazy(() => import("./pages/shop/ShopOffers"));
const ShopNew = lazy(() => import("./pages/shop/ShopNew"));
const ShopBrands = lazy(() => import("./pages/shop/ShopBrands"));
const ShopFavorites = lazy(() => import("./pages/shop/ShopFavorites"));
const ShopCartPage = lazy(() => import("./pages/shop/ShopCartPage"));
const MyOrders = lazy(() => import("./pages/MyOrders"));
const ShopPrivacy = lazy(() => import("./pages/shop/ShopPrivacy"));
const ShopTerms = lazy(() => import("./pages/shop/ShopTerms"));
const ShopHelp = lazy(() => import("./pages/shop/ShopHelp"));
const ShopNotFound = lazy(() => import("./pages/shop/ShopNotFound"));
const ShopLoginModal = lazy(() => import("./components/public/ShopLoginModal"));
const ShopProfileModal = lazy(() => import("./components/public/ShopProfileModal"));
const Inventory = lazy(() => import("./pages/Inventory"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));

function App() {
  const isLoggedIn = useLoginStore((s) => s.isLoggedIn);
  const token = useLoginStore((s) => s.token);
  const publicToken = usePublicInventoryStore((s) => s.publicToken);
  const { pathname } = useLocation();

  /* El socket se conecta con el token vigente (empleado o link público) */
  useEffect(() => {
    syncSocketConnection();
  }, [token, publicToken]);

  /* Ecommerce: si en el sistema cambian las tarifas de delivery, se
     actualiza la configuración de la tienda (carrito y mapa se recalculan) */
  useEffect(() => {
    const onZones = ({ zones, maxDeliveryKm }) =>
      mutate("shop-config", (current) => ({ ...(current || {}), deliveryZones: zones, maxDeliveryKm }), {
        revalidate: false,
      });
    socket.on("deliveryZonesUpdated", onZones);

    /* Ecommerce: se vendió (o se anuló una venta) en una sucursal: se recarga
       su catálogo. Si el pedido del cliente ya no entra, el carrito se ajusta
       solo (syncWithCatalog) y se le avisa. */
    const onStock = ({ locationIds = [] }) =>
      mutate((key) => Array.isArray(key) && key[0] === "shop-products" && locationIds.includes(key[1]));
    socket.on("stockChanged", onStock);

    /* Ecommerce: se creó o cambió una oferta en el sistema: nuevos precios */
    const onOffers = () => {
      mutate("shop-offers");
      mutate((key) => Array.isArray(key) && key[0] === "shop-products");
    };
    socket.on("offersUpdated", onOffers);

    /* Ecommerce: en EcoZona cambiaron productos, precios (margen), stock,
       traspasos, importaciones o sucursales: se recarga el catálogo */
    const onCatalog = () => {
      mutate((key) => Array.isArray(key) && key[0] === "shop-products");
      mutate("shop-locations"); // sucursales nuevas o editadas
    };
    socket.on("catalogChanged", onCatalog);

    /* Al reconectar (celular bloqueado, señal que se cortó) se pudo perder un
       aviso: se recargan catálogo, ofertas y tarifas. La primera conexión no
       cuenta (los datos recién se cargaron). */
    let connectedOnce = false;
    const onConnect = () => {
      if (!connectedOnce) {
        connectedOnce = true;
        return;
      }
      onOffers();
      mutate("shop-config");
    };
    socket.on("connect", onConnect);

    return () => {
      socket.off("deliveryZonesUpdated", onZones);
      socket.off("stockChanged", onStock);
      socket.off("offersUpdated", onOffers);
      socket.off("catalogChanged", onCatalog);
      socket.off("connect", onConnect);
    };
  }, []);

  useEffect(() => {
    const onForceLogout = () => cerrarSesion();
    socket.on("forceLogout", onForceLogout);
    return () => {
      socket.off("forceLogout", onForceLogout);
    };
  }, []);

  return (
    <>
      <GlobalStyle />
      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={null}>
          <Routes>
            <Route
              path="/login"
              element={isLoggedIn ? <Navigate to="/" /> : <Login />}
            />
            <Route path="/product/:id/:token" element={<ProductDetail />} />

            {isLoggedIn && (
              <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/inventory" replace />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/product/:id" element={<ProductDetail />} />
              </Route>
            )}

            {/* Ecommerce (sin sesión de empleado): todas las páginas comparten
                encabezado, catálogo, carrito y favoritos (ShopLayout) */}
            {!isLoggedIn && (
              <Route element={<ShopLayout />}>
                <Route path="/" element={<ShopHome />} />
                <Route path="/tienda" element={<ShopStore />} />
                <Route path="/ofertas" element={<ShopOffers />} />
                <Route path="/nuevos" element={<ShopNew />} />
                <Route path="/marcas" element={<ShopBrands />} />
                <Route path="/favoritos" element={<ShopFavorites />} />
                <Route path="/cart" element={<ShopCartPage />} />
                <Route path="/checkout" element={<Navigate to="/cart" replace />} />
                <Route path="/pedidos" element={<MyOrders />} />
                <Route path="/privacidad" element={<ShopPrivacy />} />
                <Route path="/terminos" element={<ShopTerms />} />
                <Route path="/contacto" element={<ShopHelp />} />
                <Route path="/ayuda" element={<Navigate to="/contacto" replace />} />
                {/* dirección que no existe: se avisa en vez de mandar al inicio */}
                <Route path="*" element={<ShopNotFound />} />
              </Route>
            )}

            {isLoggedIn && <Route path="*" element={<Navigate to="/" />} />}
          </Routes>
          {/* Ingreso y perfil del cliente del ecommerce (shopAuthStore.openLogin / openProfile) */}
          {!isLoggedIn && <ShopLoginModal />}
          {!isLoggedIn && <ShopProfileModal />}
        </Suspense>
      </ErrorBoundary>
      {/* alertas y toasts de todo el sistema (services/alerts) */}
      <AlertHost />
    </>
  );
}

export default App;
