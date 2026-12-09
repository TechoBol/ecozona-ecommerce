import styled from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* Estilos compartidos de los reportes de inventario
   (Inventario valorado, Inventario físico, ...) */

/* =========================================================
   LAYOUT
   ========================================================= */

export const Wrapper = styled.div`
  min-height: 100%;
  background: transparent;
  padding: 28px 24px 40px;
  box-sizing: border-box;

  ${media.tablet} {
    /* espacio para el botón fijo inferior */
    padding: 16px 16px 110px;
  }
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 20px;

  ${media.tablet} {
    margin-bottom: 12px;
    padding: 0 4px;
  }
`;

export const Eyebrow = styled.p`
  font-size: 12px;
  font-weight: 500;
  color: ${colors.textSecondary};
  margin: 0;
`;

/* En móvil se oculta: el nombre de la página ya está en la barra superior */
export const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${colors.text};

  ${media.tablet} {
    display: none;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};

  ${media.tablet} {
    font-size: 13px;
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`;

/* =========================================================
   TARJETA
   ========================================================= */

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  box-sizing: border-box;
  padding: 24px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    gap: 14px;
    padding: 16px;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const SectionHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const SectionIcon = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 10px;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SectionName = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.text};

  ${media.tablet} {
    font-size: 15px;
  }
`;

/* Se mantiene por compatibilidad */
export const SectionTitle = styled.p`
  font-size: 12px;
  font-weight: 600;
  color: ${colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 16px;
`;

/* =========================================================
   CAMPOS
   ========================================================= */

/* Grilla de filtros.
   $cols: columnas en desktop (por defecto 4).
   Móvil: 2 columnas; el primero a todo el ancho (y el último si $cols es par). */
export const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 4 }) => $cols}, minmax(0, 1fr));
  gap: 16px;

  ${media.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    > :first-child {
      grid-column: ${({ $cols = 4 }) => ($cols % 2 ? "1 / -1" : "auto")};
    }
  }

  ${media.tablet} {
    gap: 12px;

    > :first-child {
      grid-column: 1 / -1;
    }

    > :last-child {
      grid-column: ${({ $cols = 4 }) => ($cols % 2 ? "auto" : "1 / -1")};
    }
  }
`;

/* Período: Desde | Hasta | botón (desktop). Móvil: Desde | Hasta */
export const PeriodGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: end;
  gap: 16px;

  ${media.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.tablet} {
    gap: 12px;
  }
`;

/* Tarjeta dividida en bloques.
   Desktop: una sola tarjeta con separadores. Móvil: cada bloque es su propia tarjeta. */
export const SplitSection = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    gap: 12px;
    background: transparent;
    border: none;
  }
`;

export const SectionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;

  & + & {
    border-top: 1px solid ${colors.divider};
  }

  ${media.tablet} {
    gap: 14px;
    padding: 16px;
    background: ${colors.surface};
    border: 1px solid ${colors.divider};
    border-radius: ${radius.lg};

    & + & {
      border-top: 1px solid ${colors.divider};
    }
  }
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

/* Fila apilada (se usa en otros reportes) */
export const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const Label = styled.label`
  font-size: 12px;
  color: ${colors.textSecondary};
  padding-left: 4px;
`;

export const Input = styled.input`
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  padding: 0 16px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};
  outline: none;
  transition: border-color 0.15s;

  &::placeholder {
    color: ${colors.textDisabled};
  }
  &:focus {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    height: 48px;
    font-size: 16px;
  }
`;

export const Select = styled.select`
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  padding: 0 16px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;

  &:focus {
    border-color: ${colors.text};
  }
  &:disabled {
    background: ${colors.surfaceHover};
    color: ${colors.textDisabled};
    cursor: not-allowed;
  }

  ${media.tablet} {
    height: 48px;
    font-size: 16px;
  }
`;

/* ---------- Buscador de producto (pill con lupa y ✕) ---------- */

export const ProductField = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 6px 0 16px;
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
    height: 48px;
  }
`;

export const ProductInput = styled.input`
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

export const ProductClear = styled.button`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: ${colors.divider};
  }
`;

/* Se mantiene por compatibilidad */
export const DateRow = styled.div`
  display: flex;
  gap: 12px;

  ${media.tablet} {
    flex-direction: column;
  }
`;

export const CheckboxRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
`;

export const RadioGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

/* =========================================================
   ACCIONES
   ========================================================= */

/* Desktop: botones a la derecha al pie de la tarjeta
   ($inline: sin separador, para usarlo dentro de una grilla).
   Móvil: botón principal fijo abajo. */
export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  padding-top: ${({ $inline }) => ($inline ? "0" : "16px")};
  border-top: ${({ $inline }) => ($inline ? "none" : `1px solid ${colors.divider}`)};

  ${media.desktop} {
    grid-column: 1 / -1;
  }

  ${media.tablet} {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: calc(20px + env(safe-area-inset-bottom));
    z-index: 30;
    padding: 0;
    border: none;

    > * {
      flex: 1;
    }
  }
`;

export const PrimaryButton = styled.button`
  height: 48px;
  padding: 0 28px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: background 0.15s, opacity 0.15s;

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  ${media.tablet} {
    height: 56px;
    font-size: 16px;
    box-shadow: 0 10px 30px ${colors.shadowStrong};
  }
`;

export const GhostButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: ${radius.pill};
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.textSecondary};
  cursor: pointer;

  &:hover {
    background: ${colors.background};
    color: ${colors.text};
  }

  ${media.tablet} {
    height: 36px;
    padding: 0 12px;
    font-size: 12px;
    background: ${colors.background};
    color: ${colors.text};
  }
`;

/* Botón ancho completo (se usa en otros reportes) */
export const Button = styled.button`
  width: 100%;
  height: 48px;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  border: none;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  ${media.tablet} {
    height: 52px;
  }
`;

export const Footer = styled.div`
  position: sticky;
  bottom: 0;
  background: ${colors.background};
  padding: 10px 0;
`;

/* =========================================================
   DROPDOWN DE PRODUCTOS (se mantiene por compatibilidad)
   ========================================================= */

export const ProductDropdown = styled.div`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  box-shadow: 0 12px 32px ${colors.shadow};
  z-index: 9999;
  max-height: 260px;
  overflow-y: auto;
`;

export const ProductDropdownEmpty = styled.div`
  padding: 14px 16px;
  color: ${colors.textSecondary};
  font-size: 13px;
`;

export const ProductDropdownItem = styled.div`
  padding: 10px 16px;
  cursor: pointer;
  border-bottom: 1px solid ${colors.divider};
  transition: background 0.12s;

  &:last-child {
    border-bottom: none;
  }
  &:hover {
    background: ${colors.background};
  }
`;

export const ProductDropdownItemName = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: ${colors.text};
`;

export const ProductDropdownItemCode = styled.div`
  font-size: 11px;
  color: ${colors.textSecondary};
  margin-top: 2px;
`;
