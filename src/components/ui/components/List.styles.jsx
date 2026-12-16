import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Listas dentro de modales y detalles ──
   Filas de productos/líneas, contador, total y datos clave → valor. */

/* =========================================================
   LISTA DE FILAS
   ========================================================= */

/* =========================================================
   LISTA DE PRODUCTOS
   ========================================================= */

export const ListHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 4px 4px;
  font-size: 13px;
  font-weight: 600;

  > span:last-child {
    font-size: 12px;
    font-weight: 500;
    color: ${colors.textSecondary};
  }
`;

export const Count = styled.span`
  color: ${colors.textSecondary};
  font-weight: 500;
`;

/* Lista con scroll propio dentro de un Field $fill */
/* $boxed: dentro de un recuadro con borde (para tablas largas) */
export const ScrollList = styled.div`
  flex: 1 1 auto;
  min-height: 96px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  margin: 0 -4px;
  padding: 0 4px;

  ${({ $boxed }) =>
    $boxed &&
    css`
      margin: 0;
      /* aire a los costados para que las filas no toquen el borde */
      padding: 0 12px;
      border: 1px solid ${colors.divider};
      border-radius: ${radius.lg};

      ${media.tablet} {
        padding: 0 10px;
      }
    `}

  ${media.tablet} {
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const ItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 4px;
  border-bottom: 1px solid ${colors.divider};

  &:last-child {
    border-bottom: none;
  }
`;

/* Icono redondo al inicio de una fila (ej. etiqueta de línea) */
/* $tone: "teal" (por defecto) | "neutral" (gris) */
export const RowIcon = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ $tone }) => ($tone === "neutral" ? colors.background : colors.tealBg)};
  color: ${({ $tone }) => ($tone === "neutral" ? colors.text : colors.teal)};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const QtyBadge = styled.span`
  flex-shrink: 0;
  min-width: 52px;
  padding: 5px 10px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  background: ${({ $type }) => ($type === "add" ? colors.tealBg : colors.errorBg)};
  color: ${({ $type }) => ($type === "add" ? colors.teal : colors.errorStrong)};
`;

export const TimesBadge = styled.span`
  flex-shrink: 0;
  min-width: 40px;
  padding: 5px 8px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  background: ${colors.background};
  text-align: center;
  font-size: 13px;
  font-weight: 700;
`;

/* Cantidad editable dentro de una fila: − [150] +
   (los botones son CircleButton $size={28}) */
export const RowStepper = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.primary : colors.border)};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  transition: border-color 0.15s;

  &:focus-within {
    border-color: ${colors.text};
  }
`;

export const RowStepInput = styled.input`
  width: 48px;
  padding: 0;
  text-align: center;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: ${colors.text};

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type="number"] {
    -moz-appearance: textfield;
  }

  /* 16px en móvil para que iOS no haga zoom al escribir */
  ${media.tablet} {
    font-size: 16px;
  }
`;

export const ItemInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ItemName = styled.span`
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ItemMeta = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 12px;
  color: ${colors.textSecondary};

  strong {
    font-weight: 600;
    color: ${colors.text};
  }
`;

/* ---------- Productos ---------- */

export const ItemPrice = styled.span`
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
`;

export const EmptyList = styled.div`
  padding: 22px 12px;
  text-align: center;
  font-size: 13px;
  color: ${colors.textSecondary};
  border: 1px dashed ${colors.border};
  border-radius: ${radius.lg};

  /* segunda línea opcional, más suave */
  small {
    display: block;
    margin-top: 4px;
    font-size: 12px;
    color: ${colors.textDisabled};
  }
`;

/* =========================================================
   TOTAL
   ========================================================= */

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

/* =========================================================
   DATOS: ícono · etiqueta · valor (detalle de solo lectura)
   ========================================================= */

/* ---------- Lista de datos: icono · etiqueta · valor ---------- */

/* $columns: en desktop, los datos en dos columnas entre dos líneas */
export const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 4px;

  ${({ $columns }) =>
    $columns &&
    css`
      @media (min-width: 769px) {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        column-gap: 24px;
        border-top: 1px solid ${colors.divider};
        border-bottom: 1px solid ${colors.divider};

        > * {
          border-bottom: none;
        }
      }
    `}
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

/* =========================================================
   RESUMEN EN TARJETAS (ej. Sucursal · Productos · Total)
   ========================================================= */

/* $cols: columnas en desktop (en móvil siempre 2) */
/* $cols: columnas iguales · $template: columnas a medida (ej. "1.3fr 1fr 1fr") */
export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $cols = 4, $template }) => $template || `repeat(${$cols}, minmax(0, 1fr))`};
  gap: 8px;

  ${media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

/* $dark: la tarjeta que se destaca (ej. el total)
   $wide: en móvil ocupa toda la fila */
export const StatTile = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 14px;
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.surfaceHover)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};

  > span {
    font-size: 12px;
    opacity: 0.7;
  }

  > strong {
    font-size: 15px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > small {
    font-size: 11.5px;
    opacity: 0.6;
  }

  ${media.tablet} {
    ${({ $wide }) => $wide && "grid-column: 1 / -1;"}

    > strong {
      font-size: 14px;
    }
  }
`;

