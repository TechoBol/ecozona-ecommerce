import styled from "styled-components";
import { colors, media, fonts, displayType } from "./tokens";

/* ── Página de un producto ──
   Fotos a la izquierda (un poco más anchas) y datos a la derecha; en
   celular, una columna con las fotos arriba. */

export const ProductLayout = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: start;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-family: ${fonts.body};

  /* las fotos quedan a la vista mientras se lee al lado */
  position: sticky;
  top: 24px;

  > span {
    position: static;
    align-self: flex-start;
  }
  h1 {
    ${displayType}
    margin: 0;
    font-size: clamp(26px, 2.6vw, 36px);
    line-height: 1.12;
  }
  > [data-prices] {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }
  > p {
    margin: -8px 0 0;
    font-size: 14px;
    color: ${colors.textSecondary};
  }
  > p[data-warn] {
    color: ${colors.errorStrong};
  }
  /* botón del carrito (o el contador), un poco más alto que en la tarjeta */
  > [data-cart] > * {
    height: 52px;
    margin-top: 0;
    font-size: 16px;
  }

  ${media.tablet} {
    position: static;
    gap: 14px;
  }
`;

export const Delivery = styled.ul`
  margin: 4px 0 0;
  padding: 16px 0;
  list-style: none;
  border-top: 1px solid ${colors.divider};
  border-bottom: 1px solid ${colors.divider};
  display: grid;
  gap: 14px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  li > svg {
    flex-shrink: 0;
    margin-top: 1px;
    color: ${colors.textSecondary};
  }
  span {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  strong {
    font-size: 14.5px;
    font-weight: 600;
  }
  small {
    font-size: 13.5px;
    color: ${colors.textSecondary};
  }
`;

export const ProductFacts = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 24px;
  font-size: 14px;

  dt {
    color: ${colors.textSecondary};
  }
  dd {
    margin: 0;
    font-weight: 500;
  }
`;

export const Description = styled.div`
  h2 {
    margin: 4px 0 8px;
    font-size: 16px;
    font-weight: 600;
  }
  p {
    margin: 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${colors.textSecondary};
    white-space: pre-line;
    max-width: 60ch;
  }
`;

export const FavSlot = styled.div`
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;

  > button {
    position: static;
  }
`;

/* "Compartir": acción secundaria, discreta, debajo del carrito */
export const ShareButton = styled.button`
  align-self: flex-start;
  height: 36px;
  margin-top: -4px;
  padding: 0 12px 0 8px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${colors.textSecondary};
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;

  &:hover {
    background: ${colors.surfaceHover};
    color: ${colors.text};
  }
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
`;
