import styled, { css } from "styled-components";
import { colors, radius, media, fonts, pressable, card, primaryButton, displayType, soft } from "./tokens";

/* ── Carrito y checkout ── */

export const CartGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 28px;
  align-items: start;

  ${media.desktop} {
    grid-template-columns: minmax(0, 1fr) 340px;
    gap: 20px;
  }
  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

export const Notice = styled.div`
  border-radius: 16px;
  padding: 14px 16px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 14px;
  line-height: 1.45;
  background: ${({ $tone }) => ($tone === "error" ? colors.errorBg : colors.warningBg)};
  color: ${colors.text};

  > svg {
    flex-shrink: 0;
    margin-top: 1px;
    color: ${({ $tone }) => ($tone === "error" ? colors.errorStrong : "#A66A00")};
  }
  ul {
    margin: 4px 0 0;
    padding-left: 18px;
  }
  div {
    flex: 1;
  }
  button {
    ${pressable}
    border: none;
    background: none;
    padding: 2px 0;
    font-size: 13.5px;
    font-weight: 600;
    color: ${colors.text};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const LineList = styled.ul`
  ${card}
  margin: 0;
  padding: 0 24px;
  list-style: none;

  ${media.tablet} {
    padding: 0 14px;
  }
`;

export const Line = styled.li`
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) auto auto auto;
  align-items: center;
  gap: 20px;
  padding: 20px 0;
  border-top: 1px solid ${colors.divider};

  &:first-child {
    border-top: none;
  }

  ${({ $out }) =>
    $out &&
    css`
      > :not(:last-child) {
        opacity: 0.5;
      }
      img {
        filter: grayscale(1);
      }
    `}

  ${media.tablet} {
    grid-template-columns: 72px minmax(0, 1fr) auto;
    grid-template-areas:
      "photo info remove"
      "photo qty total";
    gap: 8px 12px;
    padding: 14px 0;

    > :nth-child(1) {
      grid-area: photo;
      align-self: start;
    }
    > :nth-child(2) {
      grid-area: info;
    }
    > :nth-child(3) {
      grid-area: qty;
      justify-self: start;
    }
    > :nth-child(4) {
      grid-area: total;
    }
    > :nth-child(5) {
      grid-area: remove;
      align-self: start;
    }
  }
`;

export const LineThumb = styled.span`
  width: 96px;
  height: 96px;
  border-radius: 14px;
  overflow: hidden;
  background: ${soft};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${media.tablet} {
    width: 72px;
    height: 72px;
    border-radius: 12px;
  }
`;

export const LineInfo = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
  strong {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }
  span {
    font-size: 14px;
    color: ${colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }
  s {
    margin-right: 6px;
  }

  ${media.tablet} {
    strong {
      font-size: 14px;
    }
    span {
      font-size: 13px;
    }
  }
`;

export const Flag = styled.em`
  align-self: flex-start;
  font-style: normal;
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: ${radius.pill};
  background: ${({ $tone }) => ($tone === "error" ? colors.errorBg : colors.warningBg)};
  color: ${({ $tone }) => ($tone === "error" ? colors.errorStrong : "#8A5800")};
`;

export const QtyStepper = styled.div`
  height: 44px;
  border: 1px solid ${colors.border};
  border-radius: 12px;
  display: flex;
  align-items: center;

  strong {
    min-width: 32px;
    text-align: center;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  button {
    ${pressable}
    width: 40px;
    height: 100%;
    border: none;
    background: none;
    color: ${colors.text};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  button:disabled {
    color: ${colors.textDisabled};
  }

  ${media.tablet} {
    height: 38px;
    button {
      width: 34px;
    }
  }
`;

export const LineTotal = styled.strong`
  min-width: 100px;
  text-align: right;
  font-size: 17px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  ${media.tablet} {
    min-width: 0;
    font-size: 15px;
  }
`;

export const RemoveButton = styled.button`
  ${pressable}
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: none;
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${colors.errorBg};
    color: ${colors.errorStrong};
  }

  ${media.tablet} {
    width: 34px;
    height: 34px;
  }
`;

export const BackLink = styled.button`
  ${pressable}
  align-self: flex-start;
  border: none;
  background: none;
  padding: 6px 0;
  font-family: ${fonts.body};
  font-size: 14.5px;
  font-weight: 600;
  color: ${colors.text};
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

/* Resumen (columna derecha) */
export const Summary = styled.aside`
  ${card}
  padding: 24px;
  position: sticky;
  top: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  h2 {
    ${displayType}
    margin: 0;
    font-size: 24px;
  }

  ${media.tablet} {
    position: static;
    padding: 18px;
  }
`;

export const Section = styled.section`
  ${card}
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scroll-margin-top: 16px;

  h2 {
    ${displayType}
    margin: 0;
    font-size: 22px;
  }
  h2 + p {
    margin: -8px 0 0;
    font-size: 14px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    padding: 18px;
  }
`;

export const RadioCard = styled.label`
  ${pressable}
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1.5px solid ${({ $on }) => ($on ? colors.text : colors.border)};
  border-radius: 14px;
  background: ${colors.surface};

  input {
    appearance: none;
    width: 20px;
    height: 20px;
    margin: 0;
    flex-shrink: 0;
    border: 1.5px solid ${colors.textSecondary};
    border-radius: 50%;
    cursor: pointer;
    display: grid;
    place-content: center;

    &::after {
      content: "";
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: ${colors.primary};
      transform: scale(0);
      transition: transform 0.12s;
    }
    &:checked {
      border-color: ${colors.primary};
    }
    &:checked::after {
      transform: scale(1);
    }
    &:focus-visible {
      outline: 2px solid ${colors.text};
      outline-offset: 2px;
    }
  }

  span {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  strong {
    font-size: 15px;
    font-weight: 600;
  }
  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
  b {
    font-size: 14.5px;
    font-variant-numeric: tabular-nums;
  }
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 15px;
  color: ${({ $muted }) => ($muted ? colors.textSecondary : colors.text)};

  span:last-child {
    font-variant-numeric: tabular-nums;
    text-align: right;
  }
`;

export const TotalRow = styled.div`
  padding-top: 14px;
  border-top: 1px solid ${colors.divider};
  display: flex;
  justify-content: space-between;
  align-items: baseline;

  span {
    font-size: 17px;
    font-weight: 600;
  }
  strong {
    font-size: 28px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

export const CheckoutButton = styled.button`
  ${primaryButton}
  width: 100%;
  height: 54px;
  border-radius: 14px;
  font-size: 16px;

  /* en celular el botón vive en la barra fija de abajo: no se repite en el resumen */
  ${({ $desktopOnly }) =>
    $desktopOnly &&
    css`
      ${media.tablet} {
        display: none;
      }
    `}
`;

export const Hint = styled.p`
  margin: -4px 0 0;

  ${media.tablet} {
    margin: 0;
  }
  text-align: center;
  font-size: 13px;
  color: ${colors.textSecondary};

  a {
    color: inherit;
    font-weight: 600;
  }
`;

export const MiniList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 280px;
  overflow-y: auto;
  /* lugar para el número de unidades sobre la foto */
  padding: 8px 2px 2px 0;

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
  }
  li > span:nth-child(2) {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  li > b {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;

export const MiniThumb = styled.span`
  position: relative;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 10px;
  background: ${soft};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px;
  }
  i {
    position: absolute;
    top: -6px;
    right: -6px;
    min-width: 20px;
    height: 20px;
    padding: 0 5px;
    box-sizing: border-box;
    border-radius: ${radius.pill};
    background: ${colors.text};
    color: ${colors.onAccent};
    font-size: 11px;
    font-style: normal;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

/* Punto de entrega en el mapa */
export const MapButton = styled.button`
  ${pressable}
  width: 100%;
  padding: 14px 16px;
  border: 1.5px ${({ $empty }) => ($empty ? "dashed" : "solid")} ${({ $invalid }) => ($invalid ? colors.error : colors.border)};
  border-radius: 14px;
  background: ${colors.surface};
  text-align: left;
  font-family: ${fonts.body};
  color: ${colors.text};
  display: flex;
  align-items: center;
  gap: 12px;

  > span:first-child {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${colors.primaryBg};
    color: ${colors.primary};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  > span:nth-child(2) {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  strong {
    font-size: 15px;
  }
  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
`;

export const FieldGrid = styled.div`
  display: grid;
  /* minmax(0, …): los campos se ajustan a la tarjeta y no al ancho propio del input */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  min-width: 0;

  > * {
    min-width: 0;
  }

  > :first-child,
  > :last-child {
    grid-column: 1 / -1;
  }

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/* Móvil: total y botón fijos abajo */
export const MobilePay = styled.div`
  display: none;

  ${media.tablet} {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    background: ${colors.surface};
    border-top: 1px solid ${colors.divider};
    box-shadow: 0 -8px 24px ${colors.shadow};
    display: flex;
    align-items: center;
    gap: 14px;

    > span {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    small {
      font-size: 12px;
      color: ${colors.textSecondary};
    }
    strong {
      font-size: 19px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    > button {
      flex: 1;
      min-width: 0;
      height: 50px;
      white-space: nowrap;
    }
  }
`;

export const MobileSpacer = styled.div`
  display: none;
  ${media.tablet} {
    display: block;
    height: 80px;
  }
`;
