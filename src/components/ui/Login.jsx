import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Inicio de sesión ──
   Desktop: panel oscuro de marca a la izquierda + formulario a la derecha.
   Móvil: el panel pasa arriba como una tarjeta baja y el formulario debajo. */

export const Wrapper = styled.div`
  min-height: 100dvh;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
  padding: 20px;
  background: ${colors.background};

  ${media.tablet} {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: calc(12px + env(safe-area-inset-top)) 12px 0;
  }
`;

/* ---------- Panel de marca ---------- */

export const BrandPanel = styled.aside`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 48px;
  border-radius: 28px;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};

  /* brillo rojo en la esquina */
  &::before {
    content: "";
    position: absolute;
    top: -120px;
    right: -120px;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(242, 5, 5, 0.55), rgba(242, 5, 5, 0) 70%);
    pointer-events: none;
  }

  > * {
    position: relative;
  }

  ${media.tablet} {
    flex-shrink: 0;
    min-height: 200px;
    padding: 28px;
    gap: 24px;

    &::before {
      top: -90px;
      right: -90px;
      width: 260px;
      height: 260px;
    }
  }
`;

export const Logo = styled.span`
  font-size: 30px;
  font-weight: 500;
  letter-spacing: -0.03em;
  color: ${colors.onAccent};

  > b {
    font-weight: 700;
    font-style: italic;
  }

  ${media.tablet} {
    font-size: 26px;
  }
`;

export const BrandContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 460px;
`;

export const BrandTitle = styled.h2`
  margin: 0;
  font-size: 40px;
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${colors.onAccent};

  ${media.tablet} {
    font-size: 22px;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }
`;

export const FeatureList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;

  ${media.tablet} {
    display: none;
  }
`;

export const Feature = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 14px;

  > span:first-child {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }

  small {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.6);
  }
`;

export const BrandFooter = styled.small`
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);

  ${media.tablet} {
    display: none;
  }
`;

/* ---------- Formulario ---------- */

export const FormSide = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.tablet} {
    flex: 1;
    align-items: flex-start;
    padding: 20px 8px calc(28px + env(safe-area-inset-bottom));
  }
`;

export const Form = styled.form`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${media.tablet} {
    gap: 20px;
  }
`;

export const Heading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  > h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: ${colors.text};
  }

  > p {
    margin: 0;
    font-size: 14px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    > h1 {
      font-size: 24px;
    }
  }
`;

export const ErrorAlert = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  background: ${colors.primaryBg};
  color: ${colors.errorStrong};
  font-size: 13.5px;
  line-height: 1.4;

  > svg {
    flex-shrink: 0;
    margin-top: 1px;
  }
`;

export const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  padding-left: 4px;
  font-size: 12.5px;
  color: ${colors.textSecondary};
`;

/* Campo con ícono a la izquierda y (opcional) botón a la derecha. $invalid: borde rojo */
export const InputBox = styled.div`
  height: 52px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px 0 18px;
  box-sizing: border-box;
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.primary : colors.border)};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  transition: border-color 0.15s, box-shadow 0.15s;

  &:focus-within {
    border-color: ${({ $invalid }) => ($invalid ? colors.primary : colors.text)};
    box-shadow: 0 0 0 3px rgba(26, 26, 26, 0.08);
  }

  > svg {
    flex-shrink: 0;
    color: ${colors.textDisabled};
  }

  > input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: 15px;
    color: ${colors.text};

    &::placeholder {
      color: ${colors.textDisabled};
    }

    /* sin el fondo celeste del autocompletado del navegador */
    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus {
      -webkit-box-shadow: 0 0 0 40px ${colors.surface} inset;
      -webkit-text-fill-color: ${colors.text};
      caret-color: ${colors.text};
      transition: background-color 9999s ease-out;
    }
  }

  ${media.tablet} {
    > input {
      font-size: 16px; /* evita el zoom automático en iPhone */
    }
  }
`;

/* Ojo para mostrar / ocultar la contraseña */
export const EyeButton = styled.button`
  all: unset;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.background};
  color: ${colors.text};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
`;

export const FieldError = styled.span`
  padding-left: 4px;
  font-size: 12.5px;
  color: ${colors.errorStrong};
`;

export const SubmitButton = styled.button`
  height: 54px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.99);
  }

  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.6;
      cursor: not-allowed;
    `}
`;

export const HelpText = styled.p`
  margin: 0;
  text-align: center;
  font-size: 13px;
  line-height: 1.5;
  color: ${colors.textSecondary};
`;
