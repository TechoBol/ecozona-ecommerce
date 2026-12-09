import styled from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Proyecciones: piezas propias de la página ──
   Tabla, resumen, campos y botones salen de los archivos
   compartidos (Table, SummaryCards, Form, Buttons...). */

/* Título + etiqueta "Modo prueba" en la misma línea */
export const TitleLine = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

/* "+1,8 pts" junto a la utilidad proyectada */
export const Delta = styled.span`
  margin-left: 8px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
  color: ${({ $down }) => ($down ? colors.primaryBg : colors.tealBg)};
`;

/* Punto ámbar a la izquierda de un producto con cambios */
export const ChangeDot = styled.span`
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ $on }) => ($on ? colors.warning : "transparent")};
`;

export const ProductCell = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
`;

/* Precio anterior tachado → precio nuevo */
export const WasPrice = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  color: ${colors.textDisabled};
  text-decoration: line-through;

  > svg {
    text-decoration: none;
  }
`;

/* =========================================================
   BARRA DE EDICIÓN EN GRUPO (aparece al marcar productos)
   ========================================================= */

export const BulkBar = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  font-size: 13px;

  > strong {
    margin-right: 6px;
    font-weight: 600;
  }

  ${media.tablet} {
    position: sticky;
    top: 0;
    z-index: 5;
    margin: 0 -16px;
    padding: 12px 16px;
    border-radius: 0 0 ${radius.lg} ${radius.lg};
  }
`;

export const BulkField = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  > span:first-child {
    opacity: 0.7;
    white-space: nowrap;
  }

  /* el campo blanco dentro de la barra oscura */
  > label {
    color: ${colors.text};
  }
`;

export const BulkActions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;

  ${media.tablet} {
    width: 100%;
    margin-left: 0;

    > button:first-child {
      flex: 1;
    }
  }
`;

/* =========================================================
   MÓVIL: los tres campos de la tarjeta
   ========================================================= */

export const CardInputs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;

  > span {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 11.5px;
    color: ${colors.textSecondary};
  }
`;

/* Etiqueta "Cambiado" en la tarjeta */
export const ChangedTag = styled.span`
  flex-shrink: 0;
  padding: 3px 8px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.warningStrong};
  font-size: 11px;
  font-weight: 600;
`;

export const CardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
`;

/* =========================================================
   BARRA DE GUARDAR
   Desktop: tarjeta al pie. Móvil: fija abajo.
   ========================================================= */

export const SaveBar = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 14px 20px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
    border: none;
    border-top: 1px solid ${colors.divider};
    border-radius: 0;
    box-shadow: 0 -8px 24px ${colors.shadow};
  }
`;

export const SaveText = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  > strong {
    font-size: 14px;
    font-weight: 600;
  }

  > span {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

export const SaveActions = styled.div`
  display: flex;
  gap: 10px;

  ${media.tablet} {
    > button:first-child {
      flex: 1;
    }
    > button:last-child {
      flex: 1.4;
    }
  }
`;

/* Espacio al final de la página en móvil para que la barra fija no tape la última tarjeta */
export const SaveBarSpacer = styled.div`
  display: none;

  ${media.tablet} {
    display: block;
    height: calc(150px + env(safe-area-inset-bottom));
  }
`;
