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
