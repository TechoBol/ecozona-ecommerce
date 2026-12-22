import styled, { css, keyframes } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Cascarón de modal de Ecozona ──
   Desktop: centrado. Móvil: pantalla completa,
   o como hoja desde abajo con $sheet (en Overlay y en Dialog).
   Uso: Overlay > Dialog > DialogHeader + DialogBody + DialogFooter.
   Los botones salen de Buttons.styles (CircleButton para cerrar,
   IconButton $size="lg" para el pie). */

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.97); }
  to { opacity: 1; transform: scale(1); }
`;

const slideUp = keyframes`
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

/* =========================================================
   ESTRUCTURA
   ========================================================= */

/* $alert: para confirmaciones cortas (AlertDialog). Va por encima
   de otro modal abierto y en móvil sale como hoja desde abajo. */
export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ $alert }) => ($alert ? 1050 : 1000)};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: ${colors.overlay};
  overscroll-behavior: contain;
  touch-action: none;
  animation: ${fadeIn} 0.15s ease;

  ${media.tablet} {
    padding: 0;
    ${({ $alert, $sheet }) => ($alert || $sheet) && "align-items: flex-end;"}
  }
`;

/* $wide: versión más ancha (Cambio de producto, origen → destino)
   $width: ancho a medida (ej. "760px" para el detalle de importación) */
export const Dialog = styled.div`
  width: ${({ $width, $wide }) => $width || ($wide ? "680px" : "560px")};
  max-width: 100%;
  max-height: min(92dvh, 960px);
  display: flex;
  flex-direction: column;
  background: ${colors.surface};
  border-radius: 24px;
  box-shadow: 0 20px 50px ${colors.shadowStrong};
  color: ${colors.text};
  touch-action: auto;
  animation: ${scaleIn} 0.18s ease;

  ${media.tablet} {
    width: 100%;
    height: 100dvh;
    max-height: none;
    border-radius: 0;
    animation: ${slideUp} 0.2s ease;
  }

  /* $sheet: en móvil sale desde abajo y mide lo que su contenido
     (hasta 92% de la pantalla); si no entra, scrollea la lista interna.
     Poner <SheetHandle /> como primer hijo para la rayita. */
  ${({ $sheet }) =>
    $sheet &&
    css`
      ${media.tablet} {
        height: auto;
        max-height: 92dvh;
        padding-top: 10px;
        border-radius: 24px 24px 0 0;
      }
    `}
`;

export const DialogHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 24px 24px 16px;

  ${media.tablet} {
    padding: 16px 16px 12px;
  }
`;

export const DialogTitleGroup = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const DialogTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
`;

export const DialogDescription = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: ${colors.textSecondary};
`;

/* =========================================================
   PIEZAS PARA MODALES DE DETALLE (solo lectura)
   Se usan junto al cascarón de StockAdjust.styles
   (Overlay, Dialog, DialogHeader, DialogBody, DialogFooter...).
   Sirven para el detalle de transferencias y para cualquier
   otro detalle: ventas, ajustes, pedidos...
   ========================================================= */

/* ---------- Encabezado: código + estado ---------- */

/* $static: el cuerpo no hace scroll; lo hace solo una lista interna
   (ScrollList), así lo de arriba queda siempre a la vista. */
export const DialogBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: ${({ $static }) => ($static ? "hidden" : "auto")};
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 4px 24px 20px;

  ${media.tablet} {
    padding: 4px 16px 20px;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const DialogFooter = styled.div`
  display: flex;
  gap: 10px;
  padding: 16px 24px 24px;
  border-top: 1px solid ${colors.divider};

  ${media.tablet} {
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
  }
`;

/* =========================================================
   PIE CON RESUMEN (ej. total a cobrar sobre los botones)
   ========================================================= */

/* =========================================================
   CONFIRMACIÓN DENTRO DEL MODAL (rechazar, anular...)
   ========================================================= */

/* ---------- Bloque de confirmación (rechazar, anular...) ---------- */

/* =========================================================
   ALERTA / CONFIRMACIÓN CORTA (ej. ¿Eliminar la marca?)
   Desktop: ventana chica centrada. Móvil: hoja desde abajo.
   Va dentro de <Overlay $alert>.
   ========================================================= */

export const AlertDialog = styled.div`
  width: 420px;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  padding: 28px 24px 24px;
  background: ${colors.surface};
  border-radius: 24px;
  box-shadow: 0 20px 50px ${colors.shadowStrong};
  color: ${colors.text};
  touch-action: auto;
  animation: ${scaleIn} 0.18s ease;

  ${media.tablet} {
    width: 100%;
    align-items: center;
    gap: 16px;
    padding: 10px 20px calc(24px + env(safe-area-inset-bottom));
    border-radius: 24px 24px 0 0;
    text-align: center;
    animation: ${slideUp} 0.2s ease;
  }
`;

/* Rayita gris de la hoja (solo móvil) */
export const SheetHandle = styled.span`
  display: none;

  ${media.tablet} {
    display: block;
    flex-shrink: 0;
    align-self: center;
    width: 40px;
    height: 4px;
    margin-bottom: 8px;
    border-radius: ${radius.pill};
    background: ${colors.border};
  }
`;

/* Círculo con ícono. $tone: "danger" (por defecto) | "warning" | "success" | "neutral" */
const alertTones = {
  danger: css`
    background: ${colors.primaryBg};
    color: ${colors.errorStrong};
  `,
  warning: css`
    background: ${colors.warningBg};
    color: ${colors.warningStrong};
  `,
  success: css`
    background: ${colors.tealBg};
    color: ${colors.teal};
  `,
  neutral: css`
    background: ${colors.background};
    color: ${colors.text};
  `,
};

export const AlertIcon = styled.span`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ $tone = "danger" }) => alertTones[$tone] || alertTones.danger}
`;

export const AlertText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const AlertTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
`;

export const AlertMessage = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: ${colors.textSecondary};
  overflow-wrap: anywhere;

  strong {
    font-weight: 600;
    color: ${colors.text};
  }
`;

/* Botones: en fila en desktop; en móvil apilados con la acción arriba.
   Poner primero el de cancelar y después el de confirmar. */
export const AlertActions = styled.div`
  width: 100%;
  display: flex;
  gap: 10px;
  padding-top: 6px;

  ${media.tablet} {
    flex-direction: column-reverse;

    /* && gana a los estilos propios del botón ($fill) */
    && > * {
      flex: none;
      width: 100%;
    }
  }
`;

/* =========================================================
   VISOR (PDF, imágenes): fondo gris con scroll propio
   ========================================================= */

