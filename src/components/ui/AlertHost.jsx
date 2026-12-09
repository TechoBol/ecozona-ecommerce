import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Check, CircleAlert, Info, TriangleAlert } from "lucide-react";

import {
  Overlay,
  AlertDialog,
  SheetHandle,
  AlertIcon,
  AlertText,
  AlertTitle,
  AlertMessage,
  AlertActions,
} from "./components/Modal.styles";
import { IconButton } from "./components/Buttons.styles";
import { ToastRegion, ToastCard, ToastIcon, ToastText } from "./components/Toast.styles";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { useAlertsStore, closeDialog, dismissToast } from "../../services/alerts";

/* ── Dibuja las alertas y toasts de services/alerts ──
   Montar una sola vez (App.jsx). Usa las mismas piezas que ConfirmDialog,
   así todas las alertas del sistema se ven igual. */

const TONE_ICONS = {
  success: Check,
  danger: CircleAlert,
  warning: TriangleAlert,
  neutral: Info,
};

function Dialog({ dialog }) {
  const confirmRef = useRef(null);
  const cancelRef = useRef(null);
  const Icon = TONE_ICONS[dialog.tone] || Info;
  const isConfirm = dialog.kind === "confirm";
  const titleId = `alert-title-${dialog.id}`;
  const messageId = `alert-message-${dialog.id}`;

  useLockBodyScroll(true);

  // foco inicial: en "cancelar" si la acción no se debe hacer por error
  useEffect(() => {
    const target = isConfirm && dialog.focusCancel ? cancelRef.current : confirmRef.current;
    target?.focus();
  }, [dialog.id, isConfirm, dialog.focusCancel]);

  // Escape = cancelar / cerrar
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault(); // que no cierre también el modal de atrás
      closeDialog(false);
    };
    // en captura: corre antes que el Escape de los modales (que respetan defaultPrevented)
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return createPortal(
    <Overlay $alert onMouseDown={(e) => e.target === e.currentTarget && closeDialog(false)}>
      <AlertDialog
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={dialog.message ? messageId : undefined}
      >
        <SheetHandle aria-hidden="true" />
        <AlertIcon $tone={dialog.tone} aria-hidden="true">
          <Icon size={24} />
        </AlertIcon>

        <AlertText>
          <AlertTitle id={titleId}>{dialog.title}</AlertTitle>
          {dialog.message && <AlertMessage id={messageId}>{dialog.message}</AlertMessage>}
        </AlertText>

        <AlertActions>
          {isConfirm && (
            <IconButton ref={cancelRef} type="button" $size="lg" onClick={() => closeDialog(false)}>
              {dialog.cancelText}
            </IconButton>
          )}
          <IconButton
            ref={confirmRef}
            type="button"
            $variant="primary"
            $size="lg"
            $fill
            onClick={() => closeDialog(true)}
          >
            {dialog.confirmText}
          </IconButton>
        </AlertActions>
      </AlertDialog>
    </Overlay>,
    document.body,
  );
}

export default function AlertHost() {
  const dialog = useAlertsStore((s) => s.dialog);
  const toasts = useAlertsStore((s) => s.toasts);

  return (
    <>
      {/* key: una alerta nueva reemplaza a la anterior y reinicia el foco */}
      {dialog && <Dialog key={dialog.id} dialog={dialog} />}

      {createPortal(
        <ToastRegion role="status" aria-live="polite">
          {toasts.map((t) => {
            const Icon = TONE_ICONS[t.tone] || Info;
            return (
              <ToastCard
                key={t.id}
                type="button"
                title="Toca para cerrar"
                onClick={() => dismissToast(t.id)}
              >
                <ToastIcon $tone={t.tone} aria-hidden="true">
                  <Icon size={18} />
                </ToastIcon>
                <ToastText>{t.message}</ToastText>
              </ToastCard>
            );
          })}
        </ToastRegion>,
        document.body,
      )}
    </>
  );
}
