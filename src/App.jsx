import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { GlobalStyle } from "./components/ui/GlobalStyle";
import AlertHost from "./components/ui/AlertHost";
import { useLoginStore } from "./components/store/loginStore";
import { usePublicInventoryStore } from "./components/store/publicInventoryStore";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import RequirePermission from "./components/guards/RequirePermission";
import ErrorBoundary from "./components/guards/ErrorBoundary";
import { cerrarSesion } from "./services/CerrarSesion";
import socket, { syncSocketConnection } from "./services/SocketIOConnection";

/* Cada pantalla se descarga recién cuando se abre: la tienda pública ya no
   baja todo el panel de administración. */
const Inventory = lazy(() => import("./pages/Inventory"));
const Cart = lazy(() => import("./pages/Cart"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const AddedToCart = lazy(() => import("./pages/AddedToCart"));

/* Ruta protegida por permiso (mismos permisos que el Sidebar) */
const guard = (perm, element, options = {}) => (
  <RequirePermission perm={perm} {...options}>
    {element}
  </RequirePermission>
);

function App() {
  const isLoggedIn = useLoginStore((s) => s.isLoggedIn);
  const token = useLoginStore((s) => s.token);
  const publicToken = usePublicInventoryStore((s) => s.publicToken);
  const { pathname } = useLocation();

  /* El socket se conecta con el token vigente (empleado o link público) */
  useEffect(() => {
    syncSocketConnection();
  }, [token, publicToken]);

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

                {/* Ventas */}
                <Route path="/cart" element={guard("canSell", <Cart />)} />
                <Route path="/added-to-cart" element={guard("canSell", <AddedToCart />)} />
              </Route>
            )}

            {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}

            {isLoggedIn && <Route path="*" element={<Navigate to="/" />} />}
          </Routes>
        </Suspense>
      </ErrorBoundary>
      {/* alertas y toasts de todo el sistema (services/alerts) */}
      <AlertHost />
    </>
  );
}

export default App;
