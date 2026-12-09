import styled from "styled-components";
import { theme } from "../Theme";

const { colors, media } = theme;

/* ── Origen → Destino ──
   Dos tarjetas lado a lado con una flecha oscura al medio.
   Se usa en transferencias, cambio de producto y sus detalles. */

const sideColor = (side) => (side === "origin" ? colors.errorStrong : colors.teal);

/* =========================================================
   FILA Y FLECHA
   ========================================================= */

export const FlowRow = styled.div`
  display: flex;
  align-items: stretch;
  gap: 12px;

  ${media.tablet} {
    gap: 6px;
  }
`;

export const FlowArrow = styled.span`
  align-self: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.tablet} {
    width: 32px;
    height: 32px;
  }
`;

/* =========================================================
   TARJETA EDITABLE (con buscador o producto elegido)
   ========================================================= */

export const ProductTile = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 18px;
  background: ${colors.surface};
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.primary : colors.border)};
  transition: border-color 0.15s;

  ${media.tablet} {
    padding: 12px;
  }
`;

export const TileHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 12px;
  color: ${colors.textSecondary};

  > span {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  strong {
    font-weight: 600;
    color: ${colors.text};
  }

  svg {
    flex-shrink: 0;
    color: ${colors.textDisabled};
  }
`;

export const TileDot = styled.span`
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ $side }) => sideColor($side)};
`;

/* "sale del stock" / "entra al stock": solo en desktop */
export const TileHint = styled.span`
  ${media.tablet} {
    display: none !important;
  }
`;

/* Producto elegido: se toca para cambiarlo */
export const TileProduct = styled.button`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  text-align: left;
  color: ${colors.text};
  cursor: pointer;

  ${media.tablet} {
    min-height: 52px;
  }
`;

export const TileName = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  ${media.tablet} {
    font-size: 12.5px;
  }
`;

export const TileCode = styled.span`
  font-size: 11.5px;
  color: ${colors.textDisabled};
`;

export const TileFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-top: 8px;
  border-top: 1px solid ${colors.divider};
  font-size: 12px;
  color: ${colors.textSecondary};
  white-space: nowrap;

  > span {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  strong {
    font-weight: 600;
    color: ${({ $side }) => sideColor($side)};
  }
`;

/* =========================================================
   TARJETA DE SOLO LECTURA (detalle)
   ========================================================= */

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

/* Texto chico debajo del valor (ej. la fecha bajo la hora) */
export const ReadTileHint = styled.span`
  font-size: 11.5px;
  color: ${colors.textSecondary};
`;
