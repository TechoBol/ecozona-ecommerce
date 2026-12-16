import styled from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Piezas propias de Ajuste de stock y Cambio de producto ──
   El modal, los campos, las listas y los botones salen de los
   archivos compartidos (Modal, Form, List, Route y Buttons.styles). */

const sideColor = (side) => (side === "origin" ? colors.errorStrong : colors.teal);

/* =========================================================
   AGREGAR
   ========================================================= */

export const StockPreview = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding-left: 4px;
  font-size: 12px;
  color: ${colors.textSecondary};

  strong {
    font-weight: 600;
    color: ${({ $tone }) =>
    $tone === "add" ? colors.teal : $tone === "subtract" ? colors.errorStrong : colors.text};
  }
`;

export const AddRow = styled.div`
  display: flex;
  gap: 10px;

  ${media.mobile} {
    flex-direction: column;

    /* en columna, flex: 1 aplastaría el botón */
    > * {
      flex: none;
    }
  }
`;

/* Cantidad (con etiqueta) + botón agregar */
export const QtyRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 12px;

  ${media.mobile} {
    flex-direction: column;
    align-items: stretch;

    > * {
      flex: none;
    }
  }
`;

export const QtyField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
`;

export const DiffNote = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 4px;
  font-size: 12px;
  line-height: 1.45;
  color: ${colors.textSecondary};

  svg {
    flex-shrink: 0;
    color: ${colors.text};
  }

  strong {
    font-weight: 600;
    color: ${colors.text};
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: ${colors.divider};
`;

/* =========================================================
   LISTA DE CAMBIOS (origen / destino por fila)
   ========================================================= */

/* ---------- Lista de cambios ---------- */

export const CrossLines = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 12.5px;
`;

export const CrossLine = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;

  > b {
    width: 10px;
    flex-shrink: 0;
    font-weight: 700;
    color: ${({ $side }) => sideColor($side)};
  }

  > span {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > small {
    flex-shrink: 0;
    font-size: 11.5px;
    color: ${colors.textSecondary};
  }
`;

export const DiffChip = styled.span`
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: ${radius.pill};
  font-size: 12px;
  white-space: nowrap;
  font-weight: ${({ $charge }) => ($charge ? 600 : 500)};
  background: ${({ $charge }) => ($charge ? colors.primaryBg : colors.background)};
  color: ${({ $charge }) => ($charge ? colors.errorStrong : colors.textSecondary)};

  ${media.mobile} {
    display: none;
  }
`;
