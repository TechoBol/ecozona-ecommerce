import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Pills de filtro reutilizables: fila deslizable tipo "breadcrumb"
   (Todas | línea ✕ › marcas). Usado en Inventario y otros pages. ── */

export const FilterRowWrapper = styled.div`
  width: 100%;
  min-width: 0;
`;

/* $wrap: las píldoras bajan de línea en vez de deslizar (ej. dentro de un modal) */
export const FilterRow = styled.div`
  display: flex;
  flex-wrap: ${({ $wrap }) => ($wrap ? "wrap" : "nowrap")};
  align-items: center;
  gap: 8px;
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 2px 0;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  /* en móvil la fila llega al borde de la pantalla para que se note que desliza */
  ${media.tablet} {
    ${({ $wrap }) =>
    !$wrap &&
    `
      margin: 0 -16px;
      padding: 2px 16px;
      width: calc(100% + 32px);
    `}
  }
`;

const chipBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 38px;
  box-sizing: border-box;
  margin: 0;
  padding: 0 16px;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  flex-shrink: 0;
  animation: chipIn 0.25s ease both;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  @keyframes chipIn {
    from {
      opacity: 0;
      transform: translateY(4px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  &:active {
    transform: scale(0.96);
  }

  ${media.tablet} {
    height: 36px;
    padding: 0 14px;
  }
`;

/* Chip normal. $active = elegido (rojo suave). $dashed = borde punteado */
export const FilterChip = styled.button`
  ${chipBase}
  border: 1px ${({ $dashed }) => ($dashed ? "dashed" : "solid")} ${({ $active }) => ($active ? colors.primary : colors.border)};
  background: ${({ $active }) => ($active ? colors.primaryBg : colors.surface)};
  color: ${({ $active }) => ($active ? colors.errorStrong : colors.text)};

  &:hover {
    border-color: ${({ $active }) => ($active ? colors.primary : colors.text)};
  }
`;

/* Chip principal en negro: "Todas" o la línea seleccionada (con ✕) */
export const FilterChipActive = styled.button`
  ${chipBase}
  border: 1px solid ${colors.sidebarBg};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  cursor: ${({ onClick }) => (onClick ? "pointer" : "default")};
  padding-right: ${({ $withClose }) => ($withClose ? "8px" : undefined)};

  &:hover {
    background: ${colors.sidebarBgHover};
  }
`;

export const ChevronSep = styled.span`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  color: ${colors.textDisabled};
  user-select: none;
  animation: chipIn 0.2s ease both;
`;

/* Círculo con ✕ dentro de un chip */
export const ChipX = styled.span`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${({ $onLight }) => ($onLight ? colors.surface : colors.onDarkBadge)};
`;

export const FilterToolbar = styled.div`
  position: fixed;
  bottom: 20px;
  left: var(--content-offset-desktop, 0px);
  width: calc(100% - var(--content-offset-desktop, 0px));
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 10;
  transition: left 0.32s cubic-bezier(0.22, 1, 0.36, 1),
              width 0.32s cubic-bezier(0.22, 1, 0.36, 1);

  ${media.tablet} {
    left: 0;
    width: 100%;
    transition: none;
    padding: 0 16px;
    box-sizing: border-box;
  }
`;

/* Separador vertical dentro de una fila de chips */
export const ChipDivider = styled.span`
  flex-shrink: 0;
  width: 1px;
  height: 22px;
  margin: 0 2px;
  background: ${colors.border};
`;

/* =========================================================
   CONTROL SEGMENTADO (desktop): "Todas | Pendientes | ..."
   $tone: "dark" (por defecto, opción activa negra) | "light" (activa blanca)
   ========================================================= */

export const Segmented = styled.div`
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  max-width: 100%;
  overflow-x: auto;
  border-radius: ${radius.pill};
  background: ${colors.background};
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const SegmentedOption = styled.button`
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, box-shadow 0.15s;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};

  ${({ $active, $tone = "dark" }) =>
    $active
      ? $tone === "light"
        ? css`
            background: ${colors.surface};
            color: ${colors.text};
            box-shadow: 0 1px 3px ${colors.shadow};
          `
        : css`
            background: ${colors.sidebarBg};
            color: ${colors.onAccent};
          `
      : css`
          background: transparent;
          color: ${colors.textSecondary};

          &:hover {
            color: ${colors.text};
          }
        `}
`;

/* =========================================================
   FILTROS APLICADOS (solo para leer, ej. "01/04 – 18/11 · Todas las sucursales")
   ========================================================= */

export const InfoChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const InfoChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  font-size: 12.5px;
  font-weight: 500;
  color: ${colors.text};
  white-space: nowrap;

  > svg {
    flex-shrink: 0;
    color: ${colors.textSecondary};
  }
`;

