import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* =========================================================
   Contenedor de DataGrid (se mantiene para las tablas de MUI)
   ========================================================= */

export const TableWrapper = styled.div`
  height: ${({ $height }) => $height || "700px"};
  width: 100%;
  background: ${colors.surface};
  border-radius: ${radius.lg};
  overflow: hidden;
  border: 1px solid ${colors.divider};

  ${({ $flex }) =>
    $flex &&
    `
    flex: 1;
    min-height: 0;
    height: auto;
  `}
`;

/* =========================================================
   TABLA PROPIA DE ECOZONA
   Desktop: tabla. Móvil: tarjetas (MobileList / MobileCard).
   ========================================================= */

/* $fill (desktop): ocupa el alto restante de la página; solo las filas
   hacen scroll, el encabezado de columnas y la paginación quedan fijos. */
export const TableCard = styled.section`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;

  ${({ $fill }) =>
    $fill &&
    css`
      flex: 1;
      min-height: 0;
    `}

  ${media.tablet} {
    background: transparent;
    border: none;
    overflow: visible;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

/* Barra sobre la tabla: buscador + filtros */
export const TableToolbar = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid ${colors.divider};

  ${media.tablet} {
    padding: 0;
    border: none;
    flex-direction: column;
    align-items: stretch;
    /* con wrap, cada fila tomaba el ancho de su contenido y el buscador
       empujaba el botón de fechas fuera de la pantalla */
    flex-wrap: nowrap;

    > * {
      width: 100%;
      min-width: 0;
    }
  }
`;

/* $end: grupo pegado a la derecha que no se estira (ej. filtros)
   $stackMobile: en móvil cada elemento va en su propia fila (ej. buscador + selector) */
export const ToolbarGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  flex: ${({ $end }) => ($end ? "0 0 auto" : "1 1 520px")};
  min-width: 0;
  ${({ $end }) => $end && "justify-content: flex-end; margin-left: auto;"}

  ${media.tablet} {
    flex: none;
    flex-wrap: nowrap;
    gap: 8px;

    /* el botón de fechas nunca se achica ni se corta */
    button {
      flex-shrink: 0;
    }
  }

  ${({ $stackMobile }) =>
    $stackMobile &&
    css`
      ${media.tablet} {
        flex-wrap: wrap;

        /* && sube la prioridad sobre el flex propio del buscador */
        && > * {
          flex: 1 1 100%;
          max-width: none;
        }
      }
    `}
`;

export const TableSearch = styled.label`
  flex: 1 1 280px;
  max-width: 420px;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  transition: border-color 0.15s;

  > svg {
    flex-shrink: 0;
    color: ${colors.textSecondary};
  }

  &:focus-within {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    flex: 1 1 0;
    width: auto;
    max-width: none;
    height: 48px;
    border-color: ${colors.divider};
  }

  /* $compact: buscador chico dentro de una lista o modal
     (no se estira; en móvil ocupa el ancho completo) */
  ${({ $compact }) =>
    $compact &&
    css`
      flex: none;
      width: 240px;
      height: 38px;

      ${media.tablet} {
        flex: none;
        width: 100%;
        height: 44px;
        border-color: ${colors.border};
      }
    `}
`;

/* Contenedor de ancho fijo para un selector dentro de la barra
   (ej. AutocompleteSelect de marca). En móvil ocupa todo el ancho. */
export const ToolbarField = styled.div`
  flex: 0 0 ${({ $width }) => $width || "260px"};
  min-width: 0;

  ${media.tablet} {
    flex: 1 1 100%;
  }
`;

export const TableSearchInput = styled.input`
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};

  &::placeholder {
    color: ${colors.textDisabled};
  }

  ${media.tablet} {
    font-size: 16px;
  }
`;

/* ---------- Tabla (desktop) ---------- */

export const TableScroll = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;

  ${media.tablet} {
    display: none;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th`
  position: sticky;
  top: 0;
  z-index: 2;
  height: 44px;
  padding: 0 16px;
  background: ${colors.surfaceHover};
  text-align: ${({ $align }) => $align || "left"};
  width: ${({ $width }) => $width || "auto"};
  font-size: 12px;
  font-weight: 600;
  color: ${colors.textSecondary};
  white-space: nowrap;
`;

/* $changed: fila con cambios sin guardar (fondo ámbar suave) */
export const Tr = styled.tr`
  transition: background 0.12s;
  background: ${({ $changed }) => ($changed ? colors.warningBg : "transparent")};

  &:hover {
    background: ${({ $changed }) => ($changed ? colors.warningBg : colors.surfaceHover)};
  }

  /* fila que abre un detalle al tocarla */
  ${({ $clickable }) =>
    $clickable &&
    `
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid ${colors.primary};
      outline-offset: -2px;
    }
  `}
`;

export const Td = styled.td`
  padding: 10px 16px;
  height: 56px;
  box-sizing: border-box;
  border-top: 1px solid ${colors.divider};
  font-size: 13px;
  color: ${colors.text};
  vertical-align: middle;
  text-align: ${({ $align }) => $align || "left"};
  white-space: ${({ $nowrap }) => ($nowrap ? "nowrap" : "normal")};
  max-width: ${({ $maxWidth }) => $maxWidth || "none"};
`;

export const CellStrong = styled.strong`
  font-weight: 600;
  color: ${colors.text};
`;

export const CellMuted = styled.span`
  color: ${colors.textDisabled};
`;

/* Texto principal + línea gris debajo (ej. producto + unidades) */
/* $align="right": para montos (el número grande arriba y el detalle abajo) */
export const CellStack = styled.span`
  display: flex;
  flex-direction: column;
  align-items: ${({ $align }) => ($align === "right" ? "flex-end" : "stretch")};
  text-align: ${({ $align }) => $align || "left"};
  gap: 2px;
  min-width: 0;
  /* tope de ancho: los nombres largos se cortan con "…" en vez de ensanchar la tabla */
  max-width: ${({ $maxWidth }) => $maxWidth || "360px"};

  > span:first-child {
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > span:last-child:not(:first-child) {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

/* Origen → Destino */
export const RouteCell = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;

  > svg {
    flex-shrink: 0;
    color: ${colors.textDisabled};
  }
`;

/* Etiqueta chica con ícono debajo de un dato (ej. "Excel", "Manual") */
/* $strong: texto normal (no gris) y 13px. $iconColor: color del ícono */
export const CellTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ $strong }) => ($strong ? "6px" : "5px")};
  font-size: ${({ $strong }) => ($strong ? "13px" : "12px")};
  font-weight: 400;
  color: ${({ $strong }) => ($strong ? colors.text : colors.textSecondary)};

  svg {
    flex-shrink: 0;
    color: ${({ $iconColor }) => $iconColor || "currentColor"};
  }
`;

/* Monto. $strike: tachado y gris (ej. venta anulada) · $muted: gris (ej. Bs. 0,00)
   · $danger: rojo (ej. saldo descuadrado) */
export const CellAmount = styled.span`
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $strike, $muted, $danger }) =>
    $danger ? colors.errorStrong : $strike || $muted ? colors.textDisabled : colors.text};
  text-decoration: ${({ $strike }) => ($strike ? "line-through" : "none")};
`;

/* ---------- Tarjetas (móvil) ---------- */

export const MobileList = styled.div`
  display: none;

  ${media.tablet} {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

/* $changed: tarjeta con cambios sin guardar */
export const MobileCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  background: ${({ $changed }) => ($changed ? colors.warningBg : colors.surface)};
  border: 1px solid ${({ $changed }) => ($changed ? colors.warning : colors.divider)};
  border-radius: ${radius.lg};
`;

export const MobileCardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  > div > span {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

/* Franja gris dentro de la tarjeta (ej. ruta origen → destino) */
export const MobileCardBand = styled.div`
  padding: 10px 12px;
  border-radius: ${radius.md};
  background: ${colors.surfaceHover};
  font-size: 12.5px;
  overflow: hidden;
`;

/* Fila etiqueta → valor dentro de MobileCardBand */
export const BandRow = styled.span`
  display: flex;
  justify-content: space-between;
  gap: 12px;

  & + & {
    margin-top: 6px;
  }

  > span:first-child {
    flex-shrink: 0;
    color: ${colors.textSecondary};
  }
  > span:last-child {
    min-width: 0;
    text-align: right;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const MobileCardActions = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 2 }) => $cols}, minmax(0, 1fr));
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${colors.divider};

  > button {
    width: 100%;
    height: 40px;
    font-size: 13px;
  }
`;

/* Pie de la tarjeta: monto grande a la izquierda, botones a la derecha */
export const MobileCardFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${colors.divider};

  > button {
    height: 40px;
    font-size: 13px;
  }
`;

export const MobileCardTotal = styled.strong`
  flex: 1;
  min-width: 0;
  font-size: 17px;
  font-weight: 700;

  > span {
    font-weight: inherit;
  }
`;

/* Pastilla de valor con color según qué tan bueno es (ej. % de utilidad).
   $tone: "good" (verde) | "warn" (ámbar) | "bad" (rojo) */
const valueTones = {
  good: { bg: colors.tealBg, fg: colors.teal },
  warn: { bg: colors.warningBg, fg: colors.warningStrong },
  bad: { bg: colors.primaryBg, fg: colors.errorStrong },
};

export const ValuePill = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: ${radius.pill};
  background: ${({ $tone }) => (valueTones[$tone] || valueTones.warn).bg};
  color: ${({ $tone }) => (valueTones[$tone] || valueTones.warn).fg};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
`;

/* Franja gris con 2 o 3 datos en columnas dentro de una tarjeta móvil
   (ej. Costo · Utilidad · Total). El último va alineado a la derecha. */
export const MobileCardStats = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 3 }) => $cols}, minmax(0, 1fr));
  gap: 6px;
  padding: 10px 12px;
  border-radius: ${radius.md};
  background: ${colors.surfaceHover};
  font-size: 12px;

  > span {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    color: ${colors.textSecondary};
  }

  > span > strong {
    font-size: 12.5px;
    font-weight: 600;
    color: ${colors.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > span {
    align-items: flex-start;
  }

  > span:last-child {
    text-align: right;
    align-items: flex-end;
  }
`;

/* Monto + pastilla en la misma celda (ej. "Bs. 7  51,3%") */
export const AmountWithPill = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  white-space: nowrap;

  > span:first-child {
    font-weight: 600;
  }
`;

/* ---------- Vacío ---------- */

export const TableEmpty = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 56px 24px;
  text-align: center;

  strong {
    font-size: 15px;
    font-weight: 600;
    color: ${colors.text};
  }

  span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    background: ${colors.surface};
    border: 1px dashed ${colors.border};
    border-radius: ${radius.lg};
  }
`;

/* ---------- Paginación ---------- */

export const Pagination = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  padding: 12px 16px;
  border-top: 1px solid ${colors.divider};
  font-size: 13px;
  color: ${colors.textSecondary};

  ${media.tablet} {
    justify-content: space-between;
    padding: 4px 4px 0;
    border: none;
  }
`;

export const PageSize = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;

  select {
    height: 34px;
    padding: 0 12px;
    border: 1px solid ${colors.border};
    border-radius: ${radius.pill};
    background: ${colors.surface};
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    color: ${colors.text};
    cursor: pointer;
  }

  ${media.tablet} {
    display: none;
  }
`;

export const PageInfo = styled.span`
  color: ${colors.text};
`;

export const PageNav = styled.div`
  display: flex;
  gap: 6px;

  ${media.tablet} {
    display: contents;
  }
`;

export const PageButton = styled.button`
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:disabled {
    background: ${colors.background};
    color: ${colors.border};
    cursor: not-allowed;
  }

  ${media.tablet} {
    width: 44px;
    height: 44px;

    &:first-child {
      order: -1;
    }

    &:disabled {
      background: ${colors.surface};
    }
  }
`;

/* =========================================================
   CATÁLOGOS (marcas, líneas, categorías...)
   ========================================================= */

/* Círculo con la inicial + nombre */
export const CellIdentity = styled.span`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  > strong {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

/* $dark: fondo negro azulado (ej. abreviatura de sucursal)
   $square: esquinas redondeadas en vez de círculo */
export const Avatar = styled.span`
  width: ${({ $size = 36 }) => $size}px;
  height: ${({ $size = 36 }) => $size}px;
  flex-shrink: 0;
  border-radius: ${({ $square }) => ($square ? radius.md : "50%")};
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.background)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ $dark }) => ($dark ? "12px" : "13px")};
  font-weight: ${({ $dark }) => ($dark ? 700 : 600)};
  letter-spacing: ${({ $dark }) => ($dark ? "0.02em" : "normal")};
  text-transform: uppercase;
`;

/* Pastilla gris con ícono (ej. tipo "Almacén") */
export const PillTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  font-size: 12.5px;
  font-weight: 500;
  color: ${colors.text};
  white-space: nowrap;

  > svg {
    flex-shrink: 0;
    color: ${colors.textSecondary};
  }
`;

/* ---------- Móvil: lista compacta en una sola tarjeta ---------- */

export const MobileRows = styled.div`
  display: none;

  ${media.tablet} {
    display: flex;
    flex-direction: column;
    background: ${colors.surface};
    border: 1px solid ${colors.divider};
    border-radius: ${radius.lg};
    overflow: hidden;
  }
`;

export const MobileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 8px 12px 12px;

  & + & {
    border-top: 1px solid ${colors.divider};
  }

  /* fila que abre un detalle al tocarla */
  ${({ $clickable }) =>
    $clickable &&
    `
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background 0.12s;

    &:active {
      background: ${colors.surfaceHover};
    }

    &:focus-visible {
      outline: 2px solid ${colors.primary};
      outline-offset: -2px;
    }
  `}
`;

export const MobileRowInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;

  > strong {
    max-width: 100%;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

/* Los botones de la fila (editar, eliminar) son CircleButton
   y la pastilla "6 líneas" es CountChip, en Buttons.styles. */
