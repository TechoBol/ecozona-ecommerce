import io from "socket.io-client";
import { useLoginStore } from "../components/store/loginStore";
import { usePublicInventoryStore } from "../components/store/publicInventoryStore";

/* Se usa el token del empleado y, en la tienda pública, el del link.
   Sin token (visitante del ecommerce) se conecta como INVITADO: el backend
   solo le manda avisos públicos (tarifas de delivery) y el pago de su QR.
   App reconecta cuando cambia el token (ver syncSocketConnection). */
const currentToken = () =>
  useLoginStore.getState().token || usePublicInventoryStore.getState().publicToken || "";

const socket = io(`${import.meta.env.VITE_API_WITHOUT_API}`, {
  autoConnect: false,
  auth: (cb) => cb({ token: currentToken() }),
});

let connectedWith = "";

const GUEST = "guest";

/* Conecta o reconecta según el token actual (sin token: como invitado) */
export const syncSocketConnection = () => {
  const identity = currentToken() || GUEST;

  if (identity === connectedWith && (socket.connected || socket.active)) return;

  connectedWith = identity;
  socket.disconnect();
  socket.connect();
};

/* Escucha el aviso de pago de un QR. El servidor solo lo envía a quien se
   suscribió a ese QR; al reconectar se pierden las salas, así que se repite. */
export const watchQrPayment = (
  qrId: number | string,
  onPaid: () => void,
): (() => void) => {
  const subscribe = () => socket.emit("subscribeQr", qrId);

  // por si la conexión se cerró (normalmente App ya la tiene abierta)
  if (!socket.connected && !socket.active) syncSocketConnection();

  const handler = ({ qrId: paidId }: { qrId: number | string }) => {
    if (Number(paidId) === Number(qrId)) onPaid();
  };

  socket.on("qrPaymentConfirmed", handler);
  // el servidor ya registró la venta de ese pago
  socket.on("qrSaleCreated", handler);
  socket.on("connect", subscribe);
  if (socket.connected) subscribe();

  return () => {
    socket.off("qrPaymentConfirmed", handler);
    socket.off("qrSaleCreated", handler);
    socket.off("connect", subscribe);
    socket.emit("unsubscribeQr", qrId);
  };
};

export default socket;
