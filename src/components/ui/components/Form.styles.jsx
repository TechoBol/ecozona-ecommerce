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

export const FormBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 18px;
  background: ${colors.surfaceHover};
  border: 1px solid ${colors.divider};
  opacity: ${({ $disabled }) => ($disabled ? 0.6 : 1)};
`;

export const BlockTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${colors.text};
`;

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

export const StepInput = styled.input`
  width: 52px;
  text-align: center;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.text};

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type="number"] {
    -moz-appearance: textfield;
  }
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

export const DropArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 16px;
  border: 1.5px dashed ${({ $dragging }) => ($dragging ? colors.teal : colors.border)};
  border-radius: 18px;
  background: ${({ $dragging }) => ($dragging ? colors.tealBg : colors.surface)};
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;

  &:hover,
  &:focus-visible {
    border-color: ${colors.text};
    outline: none;
  }

  > input {
    display: none;
  }
`;

export const DropIcon = styled.span`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${({ $dragging }) => ($dragging ? colors.surface : colors.background)};
  color: ${({ $dragging }) => ($dragging ? colors.teal : colors.text)};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DropTitle = styled.strong`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.text};

  > u {
    color: ${colors.primary};
  }
`;

export const DropHint = styled.span`
  font-size: 12px;
  line-height: 1.4;
  color: ${colors.textSecondary};
`;

/* Archivo ya elegido: cápsula verde con nombre y botón para quitarlo */
export const FileChip = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 6px 6px 6px 16px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  background: ${colors.tealBg};
  border: 1px solid ${colors.teal};
  color: ${colors.teal};

  > svg {
    flex-shrink: 0;
  }

  > span {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

/* =========================================================
   CASILLA (checkbox)
   ========================================================= */

export const Checkbox = styled.input.attrs({ type: "checkbox" })`
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  margin: 0;
  flex-shrink: 0;
  display: inline-grid;
  place-content: center;
  border: 1.5px solid ${colors.border};
  border-radius: 6px;
  background: ${colors.surface};
  cursor: pointer;
  transition: background 0.12s, border-color 0.12s;

  &::after {
    content: "";
    width: 5px;
    height: 10px;
    margin-top: -2px;
    border: solid ${colors.onAccent};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) scale(0);
    transition: transform 0.12s;
  }

  &:checked,
  &:indeterminate {
    background: ${colors.sidebarBg};
    border-color: ${colors.sidebarBg};
  }

  &:checked::after {
    transform: rotate(45deg) scale(1);
  }

  /* algunos marcados: una rayita */
  &:indeterminate::after {
    width: 10px;
    height: 0;
    margin-top: 0;
    border-width: 0 0 2px 0;
    transform: none;
  }

  &:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }

  ${media.tablet} {
    width: 22px;
    height: 22px;
  }
`;


/* =========================================================
   OPCIONES EN TARJETA (elegir una entre pocas, con nombre)
   ej. nivel de permisos: [ ① Administrador ] [ ② Encargado ]
   ========================================================= */

/* $cols: columnas (en celular siempre 2) */
export const OptionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 2 }) => $cols}, minmax(0, 1fr));
  gap: 8px;

  ${media.mobile} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

/* Usar con role="radio" y aria-checked. $active: la elegida */
export const OptionCard = styled.button`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid ${({ $active }) => ($active ? colors.text : colors.border)};
  border-radius: ${radius.md};
  background: ${({ $active }) => ($active ? colors.surfaceHover : colors.surface)};
  box-shadow: ${({ $active }) => ($active ? `inset 0 0 0 1px ${colors.text}` : "none")};
  font-family: inherit;
  text-align: left;
  color: ${colors.text};
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;

  &:hover {
    border-color: ${colors.text};
  }

  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/* Círculo con el número o la inicial; se oscurece en la elegida */
export const OptionBadge = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  background: ${({ $active }) => ($active ? colors.sidebarBg : colors.surfaceHover)};
  color: ${({ $active }) => ($active ? colors.onAccent : colors.text)};
  transition: background 0.15s, color 0.15s;
`;

/* Nombre + texto chico debajo */
export const OptionText = styled.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;

  > strong {
    font-size: 13.5px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > small {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

/* =========================================================
   SECCIONES DE UN FORMULARIO DE PÁGINA (tarjeta con título)
   ej. "Información general", "Precio y stock"
   ========================================================= */

/* $order: posición en móvil cuando las columnas se apilan */
export const FormSection = styled.section`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 22px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    padding: 16px;
    gap: 14px;
    order: ${({ $order = 0 }) => $order};
  }
`;

export const FormSectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const FormSectionTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.text};
`;

export const FormSectionHint = styled.span`
  font-size: 12.5px;
  color: ${colors.textSecondary};
`;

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

/* Un campo (ej. AutocompleteSelect) + un botón redondo al lado (ej. escanear) */
export const PickerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  > :first-child {
    flex: 1;
    min-width: 0;
  }

  > :not(:first-child) {
    flex-shrink: 0;
  }
`;
