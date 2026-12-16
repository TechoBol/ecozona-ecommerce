import { createPortal } from "react-dom";

/* Pone acciones cortas de la página a la derecha de la barra superior móvil
   (ej. el selector de fechas o un botón redondo).
   El título NO va aquí: la barra ya muestra el nombre de la sección.
   Para cambiar el título o mostrar "volver", usa useMobileTopBar().

   Uso: <MobileTopBarPortal>
          <CircleButton aria-label="Fechas">...</CircleButton>
        </MobileTopBarPortal>

   Las páginas viejas que mandan <div /><Title/><div /> siguen funcionando:
   el título y los divs vacíos se ocultan solos. */
export default function MobileTopBarPortal({ children }) {
  const slot = document.getElementById("mobile-topbar-slot");
  if (!slot) return null;
  return createPortal(children, slot);
}
