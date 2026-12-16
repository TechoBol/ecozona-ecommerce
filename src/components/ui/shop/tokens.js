import { css } from "styled-components";
import { theme } from "../Theme";

/* ── Tienda en línea: base visual (plantillas del diseñador) ──
   Colores: SIEMPRE los del theme (rojo de marca, negros y grises de los
   logos). De las plantillas se toma la estructura y la tipografía:
   títulos con serif (Fraunces) y texto con Inter. */

export const { colors, radius, media } = theme;

export const fonts = {
  display: `"Fraunces", Georgia, "Times New Roman", serif`,
  body: `"Inter", "Poppins", system-ui, sans-serif`,
};

/* Tono secundario de las plantillas (chips de categoría, íconos de
   beneficios, marcas destacadas): el gris cálido de las fotos del theme */
export const soft = colors.imagePlaceholder;

export const CONTAINER = 1200;

export const container = css`
  width: 100%;
  max-width: ${CONTAINER + 48}px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;

  ${media.tablet} {
    padding: 0 16px;
  }
`;

export const pressable = css`
  cursor: pointer;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }
  &:disabled {
    cursor: default;
  }
`;

export const card = css`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 18px;
`;

/* Títulos con serif */
export const displayType = css`
  font-family: ${fonts.display};
  font-weight: 700;
  font-optical-sizing: auto;
  letter-spacing: -0.01em;
  color: ${colors.text};
`;

/* Botón principal (rojo) y secundario (borde negro), en píldora */
export const primaryButton = css`
  ${pressable}
  height: 48px;
  padding: 0 24px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 15px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  text-decoration: none;
  transition: background 0.15s;

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }
  &:disabled {
    opacity: 0.5;
  }
`;

export const secondaryButton = css`
  ${pressable}
  height: 48px;
  padding: 0 24px;
  border: 1.5px solid ${colors.text};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 15px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  text-decoration: none;
  transition: background 0.15s, color 0.15s;

  &:hover:not(:disabled) {
    background: ${colors.text};
    color: ${colors.onAccent};
  }
  &:disabled {
    opacity: 0.5;
  }
`;
