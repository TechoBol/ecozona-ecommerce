import io from "socket.io-client";
import { useLoginStore } from "../components/store/loginStore";
import { usePublicInventoryStore } from "../components/store/publicInventoryStore";

/* El backend rechaza conexiones sin token. Se usa el del empleado y, en la
   tienda pública, el del link. La conexión la abre/cierra App según haya
   o no un token (ver syncSocketConnection). */
const currentToken = () =>
  useLoginStore.getState().token || usePublicInventoryStore.getState().publicToken || "";

const socket = io(`${import.meta.env.VITE_API_WITHOUT_API}`, {
  autoConnect: false,
  auth: (cb) => cb({ token: currentToken() }),
});

let connectedWith = "";

/* Conecta, reconecta con otro token o desconecta, según el token actual */
export const syncSocketConnection = () => {
  const token = currentToken();

  if (!token) {
    connectedWith = "";
    socket.disconnect();
    return;
  }

  if (token === connectedWith && (socket.connected || socket.active)) return;

  connectedWith = token;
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

  const handler = ({ qrId: paidId }: { qrId: number | string }) => {
    if (Number(paidId) === Number(qrId)) onPaid();
  };

  socket.on("qrPaymentConfirmed", handler);
  socket.on("connect", subscribe);
  if (socket.connected) subscribe();

  return () => {
    socket.off("qrPaymentConfirmed", handler);
    socket.off("connect", subscribe);
    socket.emit("unsubscribeQr", qrId);
  };
};

export default socket;
