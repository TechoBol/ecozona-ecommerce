import { useEffect } from "react";
import { createPortal } from "react-dom";

import {
  Overlay,
  AlertDialog,
  SheetHandle,
  AlertIcon,
  AlertText,
  AlertTitle,
  AlertMessage,
  AlertBody,
  AlertActions,
} from "../ui/components/Modal.styles";
import { IconButton } from "../ui/components/Buttons.styles";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

/* ── Confirmación genérica ──
   Desktop: ventana chica. Móvil: hoja desde abajo.

   <ConfirmDialog
     open={open}
     tone="neutral"                  // "danger" | "success" | "warning" | "neutral"
     icon={Repeat}                   // ícono de lucide
     title="¿Cambiar método de pago?"
     message={<>La venta <strong>AL-160</strong> pasará de QR a efectivo.</>}
     confirmText="Cambiar a efectivo"
     loading={saving}
     confirmDisabled={!valid}        // ej. falta un motivo
     onConfirm={...}
     onClose={...}
   >
     {opcional: un campo, un selector de fecha...}
   </ConfirmDialog> */

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  tone = "neutral",
  icon: Icon,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Volver",
  loading = false,
  confirmDisabled = false,
  children,
}) {
  useLockBodyScroll(open);

  // Escape cierra (salvo mientras guarda)
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && !e.defaultPrevented && !loading && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!open) return null;

  return createPortal(
    <Overlay $alert onMouseDown={(e) => e.target === e.currentTarget && !loading && onClose()}>
      <AlertDialog
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby={message ? "confirm-dialog-message" : undefined}
      >
        <SheetHandle aria-hidden="true" />
        {Icon && (
          <AlertIcon $tone={tone} aria-hidden="true">
            <Icon size={24} />
          </AlertIcon>
        )}

        <AlertText>
          <AlertTitle id="confirm-dialog-title">{title}</AlertTitle>
          {message && <AlertMessage id="confirm-dialog-message">{message}</AlertMessage>}
        </AlertText>

        {children && <AlertBody>{children}</AlertBody>}

        <AlertActions>
          <IconButton type="button" $size="lg" onClick={onClose} disabled={loading}>
            {cancelText}
          </IconButton>
          <IconButton
            type="button"
            $variant="primary"
            $size="lg"
            $fill
            onClick={onConfirm}
            disabled={loading || confirmDisabled}
          >
            {loading ? "Guardando..." : confirmText}
          </IconButton>
        </AlertActions>
      </AlertDialog>
    </Overlay>,
    document.body,
  );
}
