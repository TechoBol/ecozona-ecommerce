import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Botones compartidos de Ecozona ──
   Todos en cápsula. Rojo = acción principal de la pantalla.
   Blanco con borde = acciones secundarias y filtros. */

const pressable = css`
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s, opacity 0.15s;

  svg {
    flex-shrink: 0;
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

/* Botón principal — "Generar kardex", "Guardar", etc. */
export const PrimaryButton = styled.button`
  ${pressable}
  min-width: 120px;
  height: 44px;
  padding: 0 22px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }

  ${media.tablet} {
    height: 48px;
  }
`;

/* Botón secundario — cancelar, descartar */
export const SecondaryButton = styled.button`
  ${pressable}
  min-width: 120px;
  height: 44px;
  padding: 0 22px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    height: 48px;
  }
`;

/* Botón con ícono + texto (también sin ícono).
   $variant: "outline" (por defecto, blanco con borde) | "primary" (rojo) | "dark"
             | "danger" (blanco con texto rojo: Rechazar, Anular...)
             | "ghost" (sin borde ni fondo: Limpiar, acciones secundarias)
   $size: "lg" → 52px, para el pie de los modales (Cancelar / Guardar)
   $fill: ocupa el espacio libre de la fila
   $iconOnlyMobile: en móvil queda solo el ícono en un círculo
                    (el texto va dentro de un <span>) */
const iconButtonVariants = {
  outline: css`
    border: 1px solid ${colors.border};
    background: ${colors.surface};
    color: ${colors.text};
    &:hover:not(:disabled) { border-color: ${colors.text}; }
  `,
  primary: css`
    border: 1px solid ${colors.primary};
    background: ${colors.primary};
    color: ${colors.onAccent};
    &:hover:not(:disabled) { background: ${colors.primaryHover}; border-color: ${colors.primaryHover}; }
  `,
  dark: css`
    border: 1px solid ${colors.sidebarBg};
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
    &:hover:not(:disabled) { background: ${colors.sidebarBgHover}; }
  `,
  ghost: css`
    border: 1px solid transparent;
    background: transparent;
    color: ${colors.textSecondary};
    &:hover:not(:disabled) { background: ${colors.background}; color: ${colors.text}; }
  `,
  danger: css`
    border: 1px solid ${colors.border};
    background: ${colors.surface};
    color: ${colors.errorStrong};
    &:hover:not(:disabled) { border-color: ${colors.errorStrong}; background: ${colors.primaryBg}; }
  `,
};

export const IconButton = styled.button`
  ${pressable}
  height: 44px;
  padding: 0 18px;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  ${({ $variant = "outline" }) => iconButtonVariants[$variant] || iconButtonVariants.outline}
  /* crece a lo ancho; base "auto" para que en columna (mobile) no se aplaste */
  ${({ $fill }) => $fill && "flex: 1 1 auto;"}

  ${media.tablet} {
    height: 48px;
  }

  ${({ $size }) =>
    $size === "lg" &&
    css`
      && {
        height: 52px;
        padding: 0 22px;
        font-size: 15px;
      }
    `}

  ${({ $iconOnlyMobile }) =>
    $iconOnlyMobile &&
    css`
      ${media.mobile} {
        && {
          width: 52px;
          padding: 0;
          flex-shrink: 0;
        }
        > span {
          display: none;
        }
      }
    `}
`;

/* Botón de estados (guardar cambios en grillas) */
export const GridSaveButton = styled.button`
  height: 36px;
  padding: 0 14px;
  border-radius: ${radius.pill};
  border: 1px solid ${({ $hasChanges }) => ($hasChanges ? colors.primary : colors.border)};
  background: ${({ $hasChanges }) => ($hasChanges ? colors.primary : colors.surface)};
  color: ${({ $hasChanges }) => ($hasChanges ? colors.onAccent : colors.textSecondary)};
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  transition: border-color 0.15s, color 0.15s, background 0.15s, opacity 0.2s;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    opacity: ${({ disabled }) => (disabled ? 1 : 0.92)};
  }

  &:active {
    transform: ${({ disabled }) => (disabled ? "none" : "scale(0.97)")};
  }

  .spin {
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

/* Botón circular solo ícono.
   $variant: "primary" (por defecto, rojo) | "outline" (blanco con borde) | "dark"
   $active: resalta el botón (ej. filtro de fechas aplicado) */
export const IconOnlyButton = styled.button`
  ${pressable}
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  ${({ $variant = "primary", $active }) =>
    $active ? iconButtonVariants.dark : iconButtonVariants[$variant] || iconButtonVariants.primary}

  ${media.tablet} {
    width: 48px;
    height: 48px;
  }
`;

/* Botón redondo solo ícono, para dentro de tarjetas y modales
   (cerrar, PDF, editar o quitar una fila, − / + de cantidad).
   $variant: "soft" (gris, por defecto) | "surface" (blanco, sobre fondo gris)
             | "ghost" (transparente) | "dark"
   $danger: se pone rojo al pasar el mouse o al tocarlo
   $size / $mobileSize: diámetro en px (por defecto 40) */
const circleVariants = {
  soft: css`
    background: ${colors.background};
    color: ${colors.text};
    &:hover:not(:disabled) { background: ${colors.divider}; }
  `,
  surface: css`
    background: ${colors.surface};
    color: ${colors.text};
    &:hover:not(:disabled) { background: ${colors.divider}; }
  `,
  ghost: css`
    background: transparent;
    color: ${colors.textSecondary};
    &:hover:not(:disabled) { background: ${colors.background}; color: ${colors.text}; }
  `,
  dark: css`
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
    &:hover:not(:disabled) { background: ${colors.sidebarBgHover}; }
  `,
};

export const CircleButton = styled.button`
  ${pressable}
  width: ${({ $size = 40 }) => $size}px;
  height: ${({ $size = 40 }) => $size}px;
  flex-shrink: 0;
  padding: 0;
  border: none;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({ $variant = "soft" }) => circleVariants[$variant] || circleVariants.soft}

  ${({ $danger }) =>
    $danger &&
    css`
      &:hover:not(:disabled),
      &:active:not(:disabled) {
        background: ${colors.errorBg};
        color: ${colors.errorStrong};
      }
    `}

  &:disabled {
    opacity: 0.4;
  }

  ${media.tablet} {
    width: ${({ $mobileSize, $size = 40 }) => $mobileSize ?? $size}px;
    height: ${({ $mobileSize, $size = 40 }) => $mobileSize ?? $size}px;
  }
`;

/* Dos o más opciones de igual ancho (ej. Sumar / Restar).
   La elegida va en oscuro. */
export const ToggleGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 2 }) => $cols}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
`;

export const ToggleButton = styled.button`
  ${pressable}
  height: 38px;
  border: none;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: ${({ $active }) => ($active ? colors.sidebarBg : "transparent")};
  color: ${({ $active }) => ($active ? colors.onAccent : colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 500)};

  &:hover:not(:disabled) {
    color: ${({ $active }) => ($active ? colors.onAccent : colors.text)};
  }
  &:active:not(:disabled) {
    transform: none;
  }

  ${media.tablet} {
    height: 40px;
  }
`;

/* Pastilla con contador que se puede tocar (ej. "6 líneas >").
   $small: versión más baja para listas en móvil */
export const CountChip = styled.button`
  ${pressable}
  height: ${({ $small }) => ($small ? "28px" : "32px")};
  padding: 0 10px 0 12px;
  border: 1px solid ${colors.divider};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: ${({ $small }) => ($small ? "12px" : "12.5px")};
  font-weight: 500;
  color: ${colors.text};
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;

  > svg:first-child {
    color: ${colors.teal};
  }
  > svg:last-child {
    color: ${colors.textDisabled};
  }

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }
`;

/* Tarjeta-botón para abrir o descargar un archivo
   (ícono en cuadrito · nombre + descripción · ícono a la derecha).
   <FileButtonGrid> las pone en 3 columnas en desktop y en lista en móvil. */
export const FileButtonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 3 }) => $cols}, minmax(0, 1fr));
  gap: 8px;

  ${media.tablet} {
    grid-template-columns: 1fr;
  }
`;

export const FileButton = styled.button`
  ${pressable}
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  background: ${colors.surface};
  font-family: inherit;
  text-align: left;
  color: ${colors.text};
  transition: border-color 0.15s;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }

  /* ícono principal en cuadrito gris */
  > svg:first-child {
    box-sizing: content-box;
    flex-shrink: 0;
    padding: 12px;
    border-radius: ${radius.md};
    background: ${colors.background};
  }

  /* ícono de acción a la derecha */
  > svg:last-child {
    flex-shrink: 0;
    color: ${colors.textDisabled};
  }

  > span {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;

    > strong {
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    > small {
      font-size: 11.5px;
      color: ${colors.textSecondary};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  ${media.tablet} {
    padding: 12px 14px;
  }
`;

/* Barra de acción fija abajo (solo móvil). En desktop no ocupa lugar. */
export const FloatingActionBar = styled.div`
  display: none;

  ${media.tablet} {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: calc(20px + env(safe-area-inset-bottom));
    z-index: 30;
    display: flex;
    gap: 8px;

    > * {
      flex: 1;
      height: 56px;
      font-size: 16px;
      box-shadow: 0 10px 30px ${colors.shadowStrong};
    }
  }
`;

/* Ocultar en móvil (ej. el botón del encabezado que pasa a la barra fija) */
export const DesktopOnly = styled.span`
  display: contents;

  ${media.tablet} {
    display: none;
  }
`;

export const MobileOnly = styled.span`
  display: none;

  ${media.tablet} {
    display: contents;
  }
`;