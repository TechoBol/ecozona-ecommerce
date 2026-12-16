import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import { currency, displayName } from "../../utils/publicStore";
import { Viewer, ViewerPhoto, ViewerClose, ViewerPanel } from "../ui/ShopLanding.styles";

/* ── Foto del producto en grande ──
   Se abre al tocar la foto de una tarjeta del catálogo. Abajo lleva el
   nombre, el precio y el mismo botón de la tarjeta (Agregar / − n +), para
   comprar sin cerrarlo. Se cierra con la ✕, con Esc o tocando el fondo. */

export default function ProductViewer({ product, imageUrl, action, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    // sin scroll de la página mientras está abierto
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const name = displayName(product.name);

  return createPortal(
    <Viewer
      role="dialog"
      aria-modal="true"
      aria-label={name}
      // tocar el fondo cierra; tocar la foto o el panel no
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <ViewerClose ref={closeRef} type="button" aria-label="Cerrar" onClick={onClose}>
        <X size={22} />
      </ViewerClose>

      <ViewerPhoto onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img src={imageUrl} alt={name} />
      </ViewerPhoto>

      <ViewerPanel>
        <div>
          <span>{name}</span>
          <strong>{currency(product.finalPrice)}</strong>
          {product.level === "low" && <small>Últimas unidades</small>}
          {product.level === "out" && <small>Agotado</small>}
        </div>
        {action}
      </ViewerPanel>
    </Viewer>,
    document.body,
  );
}
