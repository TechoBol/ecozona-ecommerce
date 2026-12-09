import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* =========================================================
   PIEZAS PARA MODALES DE DETALLE (solo lectura)
   Se usan junto al cascarón de StockAdjust.styles
   (Overlay, Dialog, DialogHeader, DialogBody, DialogFooter...).
   Sirven para el detalle de transferencias y para cualquier
   otro detalle: ventas, ajustes, pedidos...
   ========================================================= */

/* ---------- Encabezado: código + estado ---------- */

export const HeaderLine = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const HeaderButtons = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`;

/* Botón redondo gris del encabezado (PDF, imprimir, compartir...) */
export const HeaderIconButton = styled.button`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${colors.divider};
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/* ---------- Tarjeta de solo lectura (Desde / Hacia) ---------- */

export const ReadTile = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 18px;
  background: ${colors.surfaceHover};
  border: 1px solid ${colors.divider};

  ${media.tablet} {
    padding: 12px;
  }
`;

export const ReadTileLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${colors.textSecondary};
`;

export const ReadTileValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;

  ${media.tablet} {
    font-size: 13px;
  }
`;

/* ---------- Lista de datos: icono · etiqueta · valor ---------- */

export const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 4px;
`;

export const InfoLine = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid ${colors.divider};
  font-size: 13px;

  &:last-child {
    border-bottom: none;
  }

  > svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: ${colors.textDisabled};
  }
`;

export const InfoKey = styled.span`
  width: 132px;
  flex-shrink: 0;
  color: ${colors.textSecondary};

  ${media.mobile} {
    width: 104px;
  }
`;

export const InfoText = styled.span`
  flex: 1;
  min-width: 0;
  text-align: right;
  font-weight: 500;
  overflow-wrap: anywhere;
  white-space: pre-line;
`;

/* ---------- Productos ---------- */

export const ItemPrice = styled.span`
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
`;

/* Franja oscura del total */
export const TotalBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  padding: 14px 16px;
  border-radius: ${radius.lg};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};

  > span:first-child {
    font-size: 13px;
    opacity: 0.7;
  }
  > strong {
    font-size: 18px;
    font-weight: 700;
  }
`;

/* ---------- Bloque de confirmación (rechazar, anular...) ---------- */

export const ConfirmBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 18px;
  background: ${colors.primaryBg};
  border: 1px solid ${colors.errorBg};
`;

export const ConfirmTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${colors.errorStrong};
`;

export const ConfirmText = styled.span`
  font-size: 12px;
  line-height: 1.45;
  color: ${colors.textSecondary};
`;

/* ---------- Botones del pie ---------- */

const outline = css`
  height: 52px;
  padding: 0 22px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/* Botón con borde. $danger: texto rojo (Rechazar, Anular).
   $fill: ocupa el espacio libre. $iconOnlyMobile: en móvil
   se vuelve un círculo con el icono (el texto va en <span>). */
export const OutlineButton = styled.button`
  ${outline}
  flex: ${({ $fill }) => ($fill ? 1 : "none")};
  color: ${({ $danger }) => ($danger ? colors.errorStrong : colors.text)};

  &:hover:not(:disabled) {
    border-color: ${({ $danger }) => ($danger ? colors.errorStrong : colors.text)};
    background: ${({ $danger }) => ($danger ? colors.primaryBg : colors.surface)};
  }

  ${media.mobile} {
    padding: 0 18px;

    ${({ $iconOnlyMobile }) =>
        $iconOnlyMobile &&
        css`
        width: 52px;
        padding: 0;
        flex-shrink: 0;

        > span {
          display: none;
        }
      `}
  }
`;

/* Botón principal rojo con icono (Aprobar, Confirmar...) */
export const PrimaryAction = styled.button`
  ${outline}
  flex: 1;
  border: none;
  background: ${colors.primary};
  color: ${colors.onAccent};

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }
`;