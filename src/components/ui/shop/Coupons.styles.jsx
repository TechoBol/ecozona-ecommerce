import styled from "styled-components";
import { colors, media, fonts, card, displayType, controlRadius, primaryButton, secondaryButton, inkButton } from "./tokens";

/* ── Cupones: "Mis cupones", el aviso de raspadita y la caja del carrito ──
   El cupón es un ticket: el premio grande a la izquierda, una línea punteada
   y las condiciones a la derecha. Sin colores nuevos: el rojo de marca solo
   en el premio. */

export const CouponSection = styled.section`
  margin-top: 32px;
  display: grid;
  gap: 16px;

  > h2 {
    ${displayType}
    margin: 0;
    font-size: 22px;
  }
  > p {
    margin: -8px 0 0;
    color: ${colors.textSecondary};
    font-size: 14px;
  }
`;

export const ScratchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ScratchItem = styled.article`
  ${card}
  padding: 20px;
  display: grid;
  gap: 12px;

  h3 {
    ${displayType}
    margin: 0;
    font-size: 19px;
  }
  > p {
    margin: 0;
    font-size: 14px;
    color: ${colors.textSecondary};
  }
`;

/* lo que aparece debajo de la capa */
export const Won = styled.div`
  display: grid;
  gap: 6px;
  justify-items: center;

  strong {
    ${displayType}
    font-size: clamp(26px, 5vw, 34px);
    line-height: 1.1;
    color: ${colors.primary};
  }
  span {
    font-family: ${fonts.body};
    font-size: 14px;
    color: ${colors.textSecondary};
  }
`;

export const CouponList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Ticket = styled.article`
  ${card}
  display: grid;
  grid-template-columns: minmax(120px, 0.8fr) minmax(0, 1.4fr);
  overflow: hidden;
  opacity: ${({ $muted }) => ($muted ? 0.6 : 1)};
  border-color: ${({ $selected }) => ($selected ? colors.text : colors.divider)};
  box-shadow: ${({ $selected }) => ($selected ? `inset 0 0 0 1px ${colors.text}` : "none")};

  ${media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const TicketPrize = styled.div`
  padding: 20px 16px;
  display: grid;
  align-content: center;
  gap: 4px;
  text-align: center;
  border-right: 2px dashed ${colors.divider};

  strong {
    ${displayType}
    font-size: 24px;
    line-height: 1.15;
    color: ${({ $muted }) => ($muted ? colors.textSecondary : colors.primary)};
  }
  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }

  ${media.mobile} {
    border-right: 0;
    border-bottom: 2px dashed ${colors.divider};
  }
`;

export const TicketBody = styled.div`
  padding: 16px 20px;
  display: grid;
  gap: 6px;
  align-content: center;
  font-size: 14px;

  h3 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }
  p {
    margin: 0;
    color: ${colors.textSecondary};
  }
  > div {
    margin-top: 6px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
`;

export const UseButton = styled.button`
  ${inkButton}
  height: 40px;
  padding: 0 16px;
  font-size: 14px;
`;

export const QuietButton = styled.button`
  ${secondaryButton}
  height: 40px;
  padding: 0 16px;
  font-size: 14px;
  border-width: 1px;
`;

export const CodeForm = styled.form`
  display: flex;
  gap: 8px;
  max-width: 460px;

  input {
    flex: 1;
    min-width: 0;
    height: 48px;
    padding: 0 14px;
    border: 1px solid ${colors.border};
    border-radius: ${controlRadius};
    background: ${colors.surface};
    color: ${colors.text};
    font-family: ${fonts.body};
    font-size: 15px;
    letter-spacing: 1px;
    text-transform: uppercase;

    &::placeholder {
      letter-spacing: 0;
      text-transform: none;
      color: ${colors.textSecondary};
    }
    &:focus-visible {
      outline: 2px solid ${colors.text};
      outline-offset: 1px;
    }
  }
  button {
    ${primaryButton}
    padding: 0 20px;
  }
`;

export const FormError = styled.p`
  margin: -8px 0 0;
  font-size: 13.5px;
  color: ${colors.error};
`;

/* ── Caja "Cupón" del resumen del carrito ── */
export const CartCoupon = styled.div`
  display: grid;
  gap: 10px;
  padding: 14px 0;
  border-top: 1px solid ${colors.divider};
  border-bottom: 1px solid ${colors.divider};
  font-size: 14px;

  > strong {
    font-weight: 600;
  }
  small {
    color: ${colors.textSecondary};
  }
`;

export const CouponOption = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({ $active }) => ($active ? colors.text : colors.border)};
  border-radius: ${controlRadius};
  background: ${({ $active }) => ($active ? colors.surfaceHover : colors.surface)};
  box-shadow: ${({ $active }) => ($active ? `inset 0 0 0 1px ${colors.text}` : "none")};
  color: ${colors.text};
  font-family: ${fonts.body};
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;

  span {
    min-width: 0;
    display: grid;
  }
  small {
    color: ${({ $warn }) => ($warn ? colors.error : colors.textSecondary)};
  }
  > svg {
    flex-shrink: 0;
  }
  &:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }
`;

export const InlineCode = styled.form`
  display: flex;
  gap: 6px;

  input {
    flex: 1;
    min-width: 0;
    height: 40px;
    padding: 0 12px;
    border: 1px solid ${colors.border};
    border-radius: 10px;
    background: ${colors.surface};
    color: ${colors.text};
    font-family: ${fonts.body};
    font-size: 14px;
    text-transform: uppercase;

    &::placeholder {
      text-transform: none;
      color: ${colors.textSecondary};
    }
    &:focus-visible {
      outline: 2px solid ${colors.text};
      outline-offset: 1px;
    }
  }
  button {
    height: 40px;
    padding: 0 14px;
    border: 1px solid ${colors.text};
    border-radius: 10px;
    background: ${colors.surface};
    color: ${colors.text};
    font-family: ${fonts.body};
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: ${colors.surfaceHover};
    }
    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  }
`;

export const LinkButton = styled.button`
  justify-self: start;
  padding: 0;
  border: 0;
  background: none;
  color: ${colors.text};
  font-family: ${fonts.body};
  font-size: 14px;
  text-decoration: underline;
  text-decoration-color: ${colors.border};
  text-underline-offset: 4px;
  cursor: pointer;

  &:hover {
    text-decoration-color: ${colors.text};
  }
`;

/* ── Aviso flotante "Tienes una raspadita" ── */
export const Nudge = styled.aside`
  ${card}
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 60;
  width: min(360px, calc(100vw - 32px));
  padding: 16px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: start;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14);
  animation: nudge-in 0.3s ease-out;

  @keyframes nudge-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  > svg {
    color: ${colors.primary};
    margin-top: 2px;
  }
  strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }
  p {
    margin: 2px 0 10px;
    font-size: 13.5px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    right: 16px;
    left: 16px;
    width: auto;
    /* encima de la barra "Ver carrito" del celular cuando está */
    bottom: calc(${({ $raised }) => ($raised ? "96px" : "16px")} + env(safe-area-inset-bottom));
  }
`;

export const NudgeClose = styled.button`
  width: 32px;
  height: 32px;
  margin: -6px -6px 0 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${colors.textSecondary};
  display: grid;
  place-items: center;
  cursor: pointer;

  &:hover {
    background: ${colors.surfaceHover};
    color: ${colors.text};
  }
`;
