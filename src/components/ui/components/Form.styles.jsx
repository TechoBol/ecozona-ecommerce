import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Campos de formulario de Ecozona ──
   Todos en cápsula y del mismo alto que el buscador
   (44px desktop / 48px móvil). */

/* =========================================================
   CAMPOS
   ========================================================= */

/* =========================================================
   CAMPOS
   ========================================================= */

/* $fill: ocupa el alto que sobra (para la lista con scroll interno) */
export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  ${({ $fill }) =>
    $fill &&
    css`
      /* base "auto": mide su contenido y crece/achica según el espacio
         (con base 0 se aplastaba dentro de una hoja de alto automático) */
      flex: 1 1 auto;
      min-height: 0;
    `}
`;

export const Label = styled.label`
  font-size: 12px;
  color: ${colors.textSecondary};
  padding-left: 4px;
`;

/* Campo de texto redondeado (mismo alto que el buscador).
   flex: none para que nunca se aplaste dentro de una columna;
   dentro de InlineRow ocupa el espacio libre. */
export const TextInput = styled.input`
  flex: none;
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  padding: 0 18px;
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.primary : colors.border)};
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
  &:disabled {
    background: ${colors.surfaceHover};
    color: ${colors.textSecondary};
    cursor: not-allowed;
  }

  ${media.tablet} {
    height: 48px;
    font-size: 16px;
  }
`;

/* Campos lado a lado (ej. Desde / Hasta). $cols: columnas (por defecto 2) */
export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 2 }) => $cols}, minmax(0, 1fr));
  gap: 10px;

  /* $stackMobile: en celular un campo debajo del otro */
  ${({ $stackMobile }) =>
    $stackMobile &&
    css`
      ${media.mobile} {
        grid-template-columns: minmax(0, 1fr);
      }
    `}
`;

/* Campo + botón en una misma fila */
export const InlineRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  > ${TextInput} {
    flex: 1;
    min-width: 0;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 72px;
  box-sizing: border-box;
  padding: 12px 16px;
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.primary : colors.border)};
  border-radius: 18px;
  background: ${colors.surface};
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};
  resize: vertical;
  outline: none;
  transition: border-color 0.15s;

  &::placeholder {
    color: ${colors.textDisabled};
  }
  &:focus {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    font-size: 16px;
  }
`;

export const FieldError = styled.span`
  padding-left: 4px;
  font-size: 12px;
  font-weight: 500;
  color: ${colors.errorStrong};
`;

/* =========================================================
   BLOQUE GRIS PARA AGREGAR (producto, línea...)
   ========================================================= */

/* =========================================================
   BLOQUE "AGREGAR PRODUCTO"
   ========================================================= */

/* =========================================================
   CANTIDAD: − [ 12 ] +  (los botones son CircleButton)
   ========================================================= */

export const Stepper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 4px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  flex-shrink: 0;
`;

/* =========================================================
   CAMPO CON PREFIJO (ej. "Bs. 12,50")
   ========================================================= */

/* $compact: versión baja para dentro de una tabla. $changed: borde oscuro (valor editado) */
export const AffixField = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: ${({ $width }) => $width || "100%"};
  height: 40px;
  padding: 0 14px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  cursor: text;
  transition: border-color 0.15s;

  &:focus-within {
    border-color: ${colors.text};
  }

  > span {
    flex-shrink: 0;
    font-size: 12px;
    color: ${colors.textDisabled};
  }

  ${media.tablet} {
    height: 44px;
  }

  ${({ $compact }) =>
    $compact &&
    css`
      height: 34px;
      padding: 0 10px;
      gap: 4px;

      ${media.tablet} {
        height: 40px;
      }
    `}

  ${({ $changed }) => $changed && css`border-color: ${colors.text};`}

  /* $form: mismo alto que TextInput, para usar dentro de un formulario */
  ${({ $form }) =>
    $form &&
    css`
      height: 44px;
      padding: 0 18px;
    `}

  /* $invalid: borde rojo (con FieldError debajo) */
  ${({ $invalid }) => $invalid && css`border-color: ${colors.primary};`}

  /* $disabled: no se puede editar (poner disabled también en el AffixInput) */
  ${({ $disabled }) =>
    $disabled &&
    css`
      background: ${colors.surfaceHover};
      cursor: not-allowed;

      > input {
        color: ${colors.textSecondary};
        cursor: not-allowed;
      }
    `}

  /* el prefijo o sufijo ("Bs.", "%") va como <span> antes o después del input */
`;

export const AffixInput = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  color: ${colors.text};
  text-align: right;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type="number"] {
    -moz-appearance: textfield;
  }

  ${media.tablet} {
    font-size: 16px;
  }
`;

/* =========================================================
   SUBIR ARCHIVO (zona para arrastrar + archivo elegido)
   ========================================================= */

/* =========================================================
   CASILLA (checkbox)
   ========================================================= */


/* =========================================================
   OPCIONES EN TARJETA (elegir una entre pocas, con nombre)
   ej. nivel de permisos: [ ① Administrador ] [ ② Encargado ]
   ========================================================= */

/* =========================================================
   SECCIONES DE UN FORMULARIO DE PÁGINA (tarjeta con título)
   ej. "Información general", "Precio y stock"
   ========================================================= */

/* Texto chico de ayuda debajo de un campo */
export const FieldHint = styled.small`
  padding-left: 4px;
  font-size: 12px;
  color: ${colors.textSecondary};

  strong {
    font-weight: 600;
    color: ${colors.text};
  }
`;
