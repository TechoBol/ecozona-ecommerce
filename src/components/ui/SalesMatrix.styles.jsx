import styled, { keyframes } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

const pop = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* ── Matriz de ventas: piezas propias de la página ──
   Tabla, resumen, filtros y botones salen de los archivos
   compartidos (Table, SummaryCards, Filterpills, Buttons...). */

/* =========================================================
   ENCABEZADO
   ========================================================= */

/* Título + filtros aplicados debajo */
export const TitleBlock = styled.div`
  flex: 1 1 400px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;

  ${media.tablet} {
    flex: 1 1 auto;
    gap: 0;
  }
`;

/* Móvil: botón ancho que resume los filtros y los abre */
export const FilterSummaryButton = styled.button`
  width: 100%;
  min-height: 56px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 16px;
  border: 1px solid ${colors.divider};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  text-align: left;
  color: ${colors.text};
  cursor: pointer;

  > svg {
    flex-shrink: 0;
  }

  > span:nth-of-type(1) {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;

    > strong {
      font-size: 13px;
      font-weight: 600;
    }

    > small {
      font-size: 12px;
      color: ${colors.textSecondary};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  /* la cápsula oscura "Cambiar" */
  > span:nth-of-type(2) {
    flex-shrink: 0;
    height: 38px;
    padding: 0 14px;
    border-radius: ${radius.pill};
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
    font-size: 13px;
    font-weight: 600;
    display: flex;
    align-items: center;
  }
`;

/* =========================================================
   "3 precios" + DESGLOSE
   ========================================================= */

export const PriceChip = styled.button`
  height: 26px;
  padding: 0 8px 0 10px;
  border: 1px solid ${colors.divider};
  border-radius: ${radius.pill};
  background: ${({ $open }) => ($open ? colors.sidebarBg : colors.surface)};
  color: ${({ $open }) => ($open ? colors.onAccent : colors.text)};
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: ${colors.text};
  }
`;

/* Precio + chip en la misma celda. $align="start": a la izquierda (tarjetas) */
export const PriceCell = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: ${({ $align }) => ($align === "start" ? "flex-start" : "flex-end")};
  flex-wrap: wrap;
  gap: 8px;
`;

export const PricePopover = styled.div`
  position: fixed;
  z-index: 1040;
  width: 280px;
  box-sizing: border-box;
  padding: 12px 14px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 14px;
  box-shadow: 0 12px 30px ${colors.shadowStrong};
  animation: ${pop} 0.12s ease;
`;

export const PricePopoverTitle = styled.span`
  display: block;
  padding-bottom: 8px;
  font-size: 12px;
  color: ${colors.textSecondary};
`;

export const PriceRow = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 1.2fr;
  gap: 8px;
  padding: 8px 0;
  font-size: 13px;
  border-top: 1px solid ${colors.divider};

  > span:nth-child(2) {
    text-align: center;
    color: ${colors.textSecondary};
  }

  > span:last-child {
    text-align: right;
  }

  /* fila de títulos */
  ${({ $head }) =>
    $head &&
    `
    border-top: none;
    padding-top: 0;
    font-size: 12px;
    font-weight: 600;
    color: ${colors.textSecondary};
  `}

  ${({ $head }) => !$head && `> span:first-child { font-weight: 600; }`}
`;

/* =========================================================
   VACÍO (antes de generar)
   ========================================================= */

export const EmptyIcon = styled.span`
  width: 64px;
  height: 64px;
  margin-bottom: 4px;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* Numerito rojo dentro del botón "Filtros" (cuántos filtros hay activos) */
export const ButtonBadge = styled.span`
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;
