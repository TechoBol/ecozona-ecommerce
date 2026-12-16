import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Trash2 } from "lucide-react";

import {
  Overlay,
  AlertDialog,
  SheetHandle,
  AlertIcon,
  AlertText,
  AlertTitle,
  AlertMessage,
  AlertActions,
} from "../ui/components/Modal.styles";
import { IconButton } from "../ui/components/Buttons.styles";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

/* ── Confirmar eliminación (reutilizable) ──
   Cada página dice qué está eliminando:

     <ConfirmDeleteModal
       open={openDelete}
       entity="marca"              // → "¿Eliminar la marca?"
       itemName="ECOCRISTAL"       // va en negrita en el mensaje
       details="y sus 6 líneas"    // opcional, después del nombre
       onClose={...}
       onConfirm={async () => ...} // si devuelve una promesa, el botón
     />                            // muestra "Eliminando..." mientras tanto

   También se puede pasar title / message / confirmText para
   reemplazar los textos por completo. Sin nada, dice
   "¿Eliminar este registro?" (nunca un texto equivocado). */

// palabras que van con "el" en vez de "la"
const MASCULINE = ["producto", "cliente", "usuario", "proveedor", "registro", "rol", "almacén", "pedido"];
const article = (entity) => (MASCULINE.includes(entity.toLowerCase()) ? "el" : "la");

export default function ConfirmDeleteModal({
  open,
  onClose,
  onConfirm,
  entity,
  itemName,
  details,
  title,
  message,
  confirmText = "Eliminar",
  loading = false,
}) {
  const [busy, setBusy] = useState(false);
  const working = busy || loading;

  useLockBodyScroll(open);

  useEffect(() => {
    if (open) setBusy(false);
  }, [open]);

  // Escape cierra (salvo mientras se elimina)
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && !e.defaultPrevented && !working && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!open) return null;

  const handleConfirm = async () => {
    if (working) return;
    setBusy(true);
    try {
      await onConfirm?.();
    } finally {
      setBusy(false);
    }
  };

  /* ---------- textos ---------- */

  const heading =
    title || (entity ? `¿Eliminar ${article(entity)} ${entity}?` : "¿Eliminar este registro?");

  const body =
    message ||
    (itemName ? (
      <>
        Se eliminará <strong>{itemName}</strong>
        {details ? ` ${details}` : ""}. Esta acción no se puede deshacer.
      </>
    ) : (
      "Esta acción no se puede deshacer."
    ));

  return createPortal(
    <Overlay $alert onMouseDown={(e) => e.target === e.currentTarget && !working && onClose()}>
      <AlertDialog
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        aria-describedby="confirm-delete-message"
      >
        <SheetHandle aria-hidden="true" />
        <AlertIcon aria-hidden="true">
          <Trash2 size={24} />
        </AlertIcon>

        <AlertText>
          <AlertTitle id="confirm-delete-title">{heading}</AlertTitle>
          <AlertMessage id="confirm-delete-message">{body}</AlertMessage>
        </AlertText>

        <AlertActions>
          {/* el foco arranca en Cancelar: un Enter por error no elimina */}
          <IconButton type="button" $size="lg" autoFocus onClick={onClose} disabled={working}>
            Cancelar
          </IconButton>
          <IconButton
            type="button"
            $variant="primary"
            $size="lg"
            $fill
            onClick={handleConfirm}
            disabled={working}
          >
            {working ? "Eliminando..." : confirmText}
          </IconButton>
        </AlertActions>
      </AlertDialog>
    </Overlay>,
    document.body,
  );
}