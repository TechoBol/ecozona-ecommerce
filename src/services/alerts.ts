import type { ReactNode } from "react";
import { create } from "zustand";

/* ── Alertas y toasts con el diseño de Ecozona ──
   Reemplazan a SweetAlert2. Se dibujan con las mismas piezas que
   ConfirmDialog (AlertDialog, AlertIcon, botones del sistema) en
   <AlertHost />, que se monta una sola vez en App.

   await showAlert({ tone: "success", title: "¡Pago verificado!" });
   const ok = await showConfirm({
     tone: "danger",
     title: "¿Cancelar el cobro?",
     message: <>La venta <strong>no</strong> se registrará.</>,
     confirmText: "Sí, cancelar",
     cancelText: "Seguir esperando",
     focusCancel: true,
   });
   toast({ tone: "danger", message: "No se pudo guardar" });

   Igual que SweetAlert, hay una sola ventana a la vez: abrir otra cierra la
   anterior como "cancelada" (showConfirm devuelve false). */

export type AlertTone = "success" | "danger" | "warning" | "neutral";

type DialogOptions = {
  title: ReactNode;
  message?: ReactNode;
  tone?: AlertTone;
  confirmText?: string;
  cancelText?: string;
  /** El foco (y Enter) va a "cancelar": para acciones que no se deben hacer por error */
  focusCancel?: boolean;
};

export type DialogRequest = DialogOptions & {
  id: number;
  kind: "alert" | "confirm";
  resolve: (confirmed: boolean) => void;
};

export type ToastRequest = {
  id: number;
  message: ReactNode;
  tone: AlertTone;
};

type AlertsState = {
  dialog: DialogRequest | null;
  toasts: ToastRequest[];
};

export const useAlertsStore = create<AlertsState>(() => ({
  dialog: null,
  toasts: [],
}));

let nextId = 1;
const MAX_TOASTS = 3;

const openDialog = (request: Omit<DialogRequest, "id">) => {
  const previous = useAlertsStore.getState().dialog;
  useAlertsStore.setState({ dialog: { ...request, id: nextId++ } });
  previous?.resolve(false);
};

/** Cierra la ventana abierta (true = confirmó) */
export const closeDialog = (confirmed: boolean) => {
  const current = useAlertsStore.getState().dialog;
  if (!current) return;
  useAlertsStore.setState({ dialog: null });
  current.resolve(confirmed);
};

/** Aviso con un solo botón. Se resuelve al cerrarlo. */
export const showAlert = (options: DialogOptions): Promise<void> =>
  new Promise((resolve) =>
    openDialog({
      tone: "neutral",
      confirmText: "Entendido",
      ...options,
      kind: "alert",
      resolve: () => resolve(),
    }),
  );

/** Pregunta con dos botones. true si confirma; false si cancela o se cierra. */
export const showConfirm = (options: DialogOptions): Promise<boolean> =>
  new Promise((resolve) =>
    openDialog({
      tone: "neutral",
      confirmText: "Confirmar",
      cancelText: "Volver",
      ...options,
      kind: "confirm",
      resolve,
    }),
  );

export const dismissToast = (id: number) =>
  useAlertsStore.setState((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id),
  }));

/** Aviso corto que se va solo (arriba a la derecha; arriba en móvil). */
export const toast = ({
  message,
  tone = "neutral",
  duration = 3000,
}: {
  message: ReactNode;
  tone?: AlertTone;
  duration?: number;
}) => {
  const id = nextId++;
  useAlertsStore.setState((state) => ({
    toasts: [...state.toasts, { id, message, tone }].slice(-MAX_TOASTS),
  }));
  setTimeout(() => dismissToast(id), duration);
  return id;
};
