import styled, { keyframes } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Autocompletar genérico y reutilizable ──
   Pensado para "buscar producto", "buscar cliente", sucursal, línea,
   o cualquier campo con sugerencias en vivo.
   Estilo del sistema: cápsula blanca, foco negro, lista flotante blanca. ── */

const expand = keyframes`
  from { opacity: 0; transform: scaleY(0.94) translateY(-4px); }
  to { opacity: 1; transform: scaleY(1) translateY(0); }
`;

/* Campo completo: etiqueta + control */
export const AutocompleteField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  width: 100%;
`;

export const AutocompleteLabel = styled.label`
  font-size: 12px;
  color: ${colors.textSecondary};
  padding-left: 4px;
`;

/* Contenedor relativo: envuelve el input + el dropdown flotante */
export const AutocompleteWrapper = styled.div`
  position: relative;
  width: 100%;
`;

/* Ícono a la izquierda del input (lupa) */
export const AutocompleteAdornment = styled.span`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  color: ${colors.textSecondary};
  pointer-events: none;
`;

/* Botón a la derecha del input (flecha o ✕ para limpiar) */
export const AutocompleteAction = styled.button`
  position: absolute;
  right: 7px;
  top: 50%;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: ${({ $filled }) => ($filled ? colors.background : "transparent")};
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transform: translateY(-50%) rotate(${({ $rotated }) => ($rotated ? "180deg" : "0deg")});
  transition: transform 0.2s, background 0.15s;

  &:hover:not(:disabled) {
    background: ${colors.divider};
    color: ${colors.text};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  ${media.tablet} {
    right: 9px;
  }
`;

/* Input de búsqueda en cápsula */
export const AutocompleteInput = styled.input`
  height: 44px;
  width: 100%;
  box-sizing: border-box;
  padding: 0 44px 0 ${({ $withIcon }) => ($withIcon ? "44px" : "16px")};
  border-radius: ${radius.pill};
  border: 1px solid ${colors.border};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};
  outline: none;
  text-overflow: ellipsis;
  transition: border-color 0.15s, box-shadow 0.15s;

  &::placeholder {
    color: ${colors.textDisabled};
  }

  &:focus {
    border-color: ${colors.text};
    box-shadow: 0 0 0 3px ${colors.background};
  }

  &:disabled,
  &[readonly]:not(:focus) {
    cursor: pointer;
  }

  &:disabled {
    background: ${colors.surfaceHover};
    border-color: ${colors.divider};
    color: ${colors.textSecondary};
    cursor: not-allowed;
  }

  /* 16px evita el zoom automático de iOS */
  ${media.tablet} {
    height: 48px;
    font-size: 16px;
  }
`;

/* Panel flotante con la lista de resultados */
export const AutocompleteDropdown = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  box-shadow: 0 12px 32px ${colors.shadow};
  overflow: hidden;
  z-index: 10000;
  transform-origin: top;
  animation: ${expand} 0.16s cubic-bezier(0.2, 0.8, 0.2, 1) both;
`;

export const AutocompleteList = styled.div`
  max-height: 280px;
  overflow-y: auto;
  padding: 6px;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${colors.border};
    border-radius: ${radius.pill};
  }
`;

/* Cada resultado. $active = resaltado por teclado */
export const AutocompleteItem = styled.button`
  all: unset;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: ${radius.md};
  cursor: pointer;
  background: ${({ $active }) => ($active ? colors.background : "transparent")};
  transition: background 0.12s;

  &:hover,
  &:focus-visible {
    background: ${colors.background};
  }

  > svg {
    flex-shrink: 0;
    color: ${colors.primary};
  }
`;

/* Ícono o miniatura a la izquierda del resultado */
export const AutocompleteIcon = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.background};
  color: ${colors.text};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const AutocompleteText = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
`;

export const AutocompleteName = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: ${colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const AutocompleteSubtitle = styled.span`
  font-size: 12px;
  color: ${colors.textSecondary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/* Dato extra a la derecha, por ejemplo precio o stock */
export const AutocompleteMeta = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${colors.textSecondary};
  white-space: nowrap;
  flex-shrink: 0;
`;

/* Estado vacío / sin resultados */
export const AutocompleteEmpty = styled.div`
  padding: 16px 14px;
  font-size: 13px;
  color: ${colors.textSecondary};
  text-align: center;
`;

/* Estado de carga */
export const AutocompleteLoading = styled.div`
  padding: 16px 14px;
  font-size: 13px;
  color: ${colors.textSecondary};
  text-align: center;
`;

/* Encabezado de sección opcional dentro del dropdown, ej. "Recientes" */
export const AutocompleteSectionLabel = styled.div`
  padding: 8px 12px 4px;
  font-size: 11px;
  font-weight: 600;
  color: ${colors.textSecondary};
`;