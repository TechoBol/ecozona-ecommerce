import { useLoginStore } from "../components/store/loginStore";
import { useBranchStore } from "../components/store/branchStore";
import { useCartStore } from "../components/store/cartStore";
import { useQrSessionStore } from "../components/store/qrSessionStore";
import { errorToast } from "./toasts";

/* Borra TODO lo del usuario: datos de login, sucursal elegida, carrito y
   QR reservado, para que nada quede para el siguiente usuario del equipo. */
export const clearSession = () => {
  useLoginStore.setState({
    id: 0,
    fullName: "",
    role: "",
    level: 0,
    location: "",
    isLoggedIn: false,
    token: "",
  });
  useBranchStore.getState().resetBranch();
  useCartStore.getState().clearCart();
  useQrSessionStore.getState().clear();
};

/* Sesión vencida o revocada (401 del backend o forceLogout del socket) */
export const cerrarSesion = () => {
  const wasLoggedIn = useLoginStore.getState().isLoggedIn;
  clearSession();
  if (wasLoggedIn) errorToast("Sesión expirada");
  return [];
};
