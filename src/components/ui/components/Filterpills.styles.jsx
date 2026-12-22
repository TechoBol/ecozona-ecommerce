import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Pills de filtro reutilizables: fila deslizable tipo "breadcrumb"
   (Todas | línea ✕ › marcas). Usado en Inventario y otros pages. ── */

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

/* =========================================================
   CONTROL SEGMENTADO (desktop): "Todas | Pendientes | ..."
   $tone: "dark" (por defecto, opción activa negra) | "light" (activa blanca)
   ========================================================= */

/* =========================================================
   FILTROS APLICADOS (solo para leer, ej. "01/04 – 18/11 · Todas las sucursales")
   ========================================================= */

