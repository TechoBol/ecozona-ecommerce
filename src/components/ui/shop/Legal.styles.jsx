import styled from "styled-components";

import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* Páginas legales de la tienda (privacidad, términos): índice fijo a la
   izquierda en computadora y texto a ~70 caracteres por línea. */


export const Layout = styled.div`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 48px;
  align-items: start;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;

export const Toc = styled.nav`
  position: sticky;
  top: 96px;
  font-size: 14px;

  strong {
    display: block;
    margin-bottom: 10px;
    font-size: 13px;
    color: ${colors.textSecondary};
  }
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 2px;
    border-left: 2px solid ${colors.border};
  }
  a {
    display: block;
    padding: 6px 12px;
    margin-left: -2px;
    border-left: 2px solid transparent;
    color: ${colors.textSecondary};
    text-decoration: none;
  }
  a {
    transition: color 0.15s, border-color 0.15s;
  }
  a:hover {
    color: ${colors.text};
  }
  a[aria-current] {
    color: ${colors.text};
    font-weight: 600;
    border-left-color: ${colors.primary};
  }

  ${media.tablet} {
    display: none;
  }
`;

export const Prose = styled.article`
  max-width: 70ch;
  font-size: 16px;
  line-height: 1.65;
  color: ${colors.text};

  section {
    scroll-margin-top: 96px;
    padding-top: 28px;
  }
  section + section {
    margin-top: 28px;
    border-top: 1px solid ${colors.border};
  }
  h2 {
    margin: 0 0 12px;
    font-size: 22px;
    line-height: 1.25;
  }
  h3 {
    margin: 20px 0 8px;
    font-size: 16px;
  }
  p {
    margin: 0 0 12px;
  }
  ul {
    margin: 0 0 12px;
    padding-left: 20px;
    display: grid;
    gap: 8px;
  }
  li::marker {
    color: ${colors.primary};
  }
  a {
    color: ${colors.primary};
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  ${media.tablet} {
    font-size: 15px;

    h2 {
      font-size: 19px;
    }
  }
`;

export const Summary = styled.div`
  padding: 18px 20px;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border-left: 4px solid ${colors.primary};

  p {
    margin: 0;
  }
`;

export const ContactCard = styled.div`
  display: grid;
  gap: 12px;
  padding: 18px 20px;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border: 1px solid ${colors.border};

  ${Summary} + & {
    margin-top: 16px;
  }

  > div {
    display: grid;
    grid-template-columns: 110px minmax(0, 1fr);
    gap: 12px;
  }
  span {
    color: ${colors.textSecondary};
    font-size: 14px;
  }

  ${media.tablet} {
    > div {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }
  }
`;

/* Contacto y ayuda: enlaces de WhatsApp y correo debajo de cada tema */
export const HelpActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-top: 16px;
`;

export const TopicLink = styled.a`
  && {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;
  }
`;

/* Contacto: un canal por tarjeta (WhatsApp destacado). $wide ocupa la fila entera */
export const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Channel = styled.a`
  && {
    grid-column: ${({ $wide }) => ($wide ? "1 / -1" : "auto")};
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 16px 18px;
    border-radius: ${radius.lg};
    border: 1px solid ${({ $main }) => ($main ? colors.primary : colors.border)};
    background: ${({ $main }) => ($main ? colors.primary : colors.surface)};
    color: ${({ $main }) => ($main ? colors.onAccent : colors.text)};
    font-weight: 400;
    text-decoration: none;
    transition: border-color 0.15s, background 0.15s, filter 0.15s;
  }
  &&:hover {
    ${({ $main }) => ($main ? "filter: brightness(0.93);" : `border-color: ${colors.text};`)}
  }
  &&:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }

  > svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: ${({ $main }) => ($main ? colors.onAccent : colors.primary)};
  }
  > span {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.4;
  }
  strong {
    font-size: 16px;
    font-weight: 600;
  }
  > span > span {
    font-size: 15px;
    overflow-wrap: anywhere;
  }
  small {
    margin-top: 4px;
    font-size: 13px;
    opacity: ${({ $main }) => ($main ? 0.9 : 1)};
    color: ${({ $main }) => ($main ? "inherit" : colors.textSecondary)};
  }
`;

/* Encabezado de las preguntas frecuentes, separado del contacto */
export const FaqIntro = styled.div`
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid ${colors.border};

  h2 {
    margin: 0 0 4px;
    font-size: 26px;
  }
  p {
    margin: 0;
    color: ${colors.textSecondary};
  }
  & + section {
    border-top: none;
    margin-top: 0;
  }
`;
