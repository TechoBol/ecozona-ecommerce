import styled from "styled-components";
import { Link } from "react-router-dom";
import { colors, radius, media, fonts, card, displayType, pressable, soft } from "./tokens";

/* ── Ofertas, Nuevos productos, Marcas ── */

export const OfferBanners = styled.section`
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 20px;

  ${media.tablet} {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const SideBanners = styled.div`
  display: grid;
  grid-auto-rows: 1fr;
  gap: 20px;

  ${media.tablet} {
    grid-template-rows: none;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
`;

/* La oferta destacada: fondo rojo de marca, foto del banner a la derecha */
export const FeaturedOffer = styled.article`
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  background: ${colors.primary};
  color: ${colors.onAccent};
  padding: 40px;
  min-height: 300px;
  display: grid;
  grid-template-columns: ${({ $withPhoto }) => ($withPhoto ? "minmax(0, 1.2fr) minmax(0, 1fr)" : "minmax(0, 1fr)")};
  gap: 24px;
  align-items: center;

  h2 {
    ${displayType}
    color: inherit;
    margin: 0;
    font-size: clamp(30px, 3.4vw, 46px);
    line-height: 1.05;
  }
  p {
    margin: 12px 0 0;
    font-size: 16px;
    line-height: 1.5;
    opacity: 0.9;
    max-width: 460px;
  }

  ${media.tablet} {
    grid-template-columns: 1fr;
    padding: 24px 20px;
    min-height: 0;
    border-radius: 22px;
  }
`;

export const OfferPhoto = styled.div`
  align-self: stretch;
  border-radius: 20px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.14);
  min-height: 200px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  ${media.tablet} {
    min-height: 0;
    aspect-ratio: 2 / 1;
  }
`;

export const Countdown = styled.div`
  margin-top: 22px;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 14px;

  span {
    opacity: 0.85;
  }
  b {
    min-width: 54px;
    height: 50px;
    padding: 0 8px;
    box-sizing: border-box;
    border-radius: 12px;
    background: ${colors.surface};
    color: ${colors.text};
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-variant-numeric: tabular-nums;
    line-height: 1.1;
  }
  b small {
    font-size: 10.5px;
    font-weight: 500;
    color: ${colors.textSecondary};
  }
`;

export const OfferCta = styled.button`
  ${pressable}
  margin-top: 22px;
  height: 48px;
  padding: 0 24px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-family: ${fonts.body};
  font-size: 15px;
  font-weight: 600;
`;

export const SideOffer = styled.button`
  ${pressable}
  ${card}
  border-radius: 22px;
  padding: 22px 24px;
  text-align: left;
  font-family: ${fonts.body};
  color: ${colors.text};
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  transition: border-color 0.15s;
  background: ${({ $dark }) => ($dark ? colors.text : colors.surface)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};

  &:hover {
    border-color: ${colors.primary};
  }

  strong {
    ${displayType}
    color: inherit;
    font-size: 22px;
    line-height: 1.15;
  }
  em {
    font-style: normal;
    font-size: 30px;
    font-weight: 700;
    color: ${colors.primary};
  }
  small {
    font-size: 13.5px;
    opacity: 0.75;
  }

  ${media.tablet} {
    padding: 16px;

    strong {
      font-size: 17px;
    }
    em {
      font-size: 24px;
    }
  }
`;

/* Producto más nuevo, en grande */
export const FeaturedNew = styled.article`
  ${card}
  border-radius: 28px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1fr;

  ${media.tablet} {
    grid-template-columns: 1fr;
    border-radius: 22px;
  }
`;

export const FeaturedPhoto = styled.button`
  ${pressable}
  border: none;
  padding: 0;
  background: ${soft};
  color: ${colors.textDisabled};
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${media.tablet} {
    aspect-ratio: 16 / 9;
  }
`;

export const FeaturedInfo = styled.div`
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;

  > span {
    align-self: flex-start;
    height: 28px;
    padding: 0 12px;
    border-radius: ${radius.pill};
    background: ${colors.success};
    color: ${colors.onAccent};
    font-size: 13px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
  }
  h2 {
    ${displayType}
    margin: 0;
    font-size: clamp(26px, 3vw, 38px);
    line-height: 1.1;
  }
  p {
    margin: 0;
    color: ${colors.textSecondary};
    font-size: 15px;
  }
  > div:last-child {
    max-width: 320px;
  }

  ${media.tablet} {
    padding: 20px 18px 22px;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  flex-wrap: wrap;

  > :first-child {
    flex: 1;
    min-width: 0;
  }
`;

/* ── Marcas ── */

export const BrandSearch = styled.label`
  height: 48px;
  width: min(360px, 100%);
  padding: 0 16px;
  box-sizing: border-box;
  border: 1.5px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  gap: 10px;

  &:focus-within {
    border-color: ${colors.text};
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: none;
    font-family: ${fonts.body};
    font-size: 15px;
    color: ${colors.text};
  }
`;

export const FeaturedBrands = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  ${media.tablet} {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const BrandFeature = styled(Link)`
  ${pressable}
  ${card}
  border-radius: 24px;
  padding: 24px;
  text-decoration: none;
  color: ${colors.text};
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.15s, box-shadow 0.2s;

  &:hover {
    border-color: ${colors.primary};
    box-shadow: 0 10px 28px ${colors.shadow};
  }

  strong {
    ${displayType}
    font-size: 24px;
  }
  p {
    margin: 0;
    font-size: 14px;
    color: ${colors.textSecondary};
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  small {
    margin-top: auto;
    color: ${colors.primary};
    font-size: 14px;
    font-weight: 600;
  }

  /* celular: iniciales a la izquierda, texto a la derecha */
  ${media.tablet} {
    border-radius: 20px;
    padding: 16px;
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr);
    column-gap: 14px;
    row-gap: 4px;

    > span:first-child {
      grid-row: 1 / span 3;
      width: 48px;
      height: 48px;
      border-radius: 14px;
      font-size: 19px;
    }
    strong {
      font-size: 20px;
    }
    p {
      -webkit-line-clamp: 1;
    }
    small {
      margin-top: 2px;
    }
  }
`;

/* Iniciales de la marca (no hay logos cargados) */
export const Monogram = styled.span`
  width: ${({ $size = 64 }) => $size}px;
  height: ${({ $size = 64 }) => $size}px;
  flex-shrink: 0;
  border-radius: ${({ $size = 64 }) => ($size > 50 ? 18 : 12)}px;
  background: ${({ $tone }) => ($tone === "dark" ? colors.text : $tone === "red" ? colors.primary : soft)};
  color: ${({ $tone }) => ($tone ? colors.onAccent : colors.text)};
  font-family: ${fonts.display};
  font-size: ${({ $size = 64 }) => Math.round($size * 0.38)}px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LetterBar = styled.div`
  display: flex;
  gap: 4px;
  flex-wrap: wrap;

  button {
    ${pressable}
    min-width: 38px;
    height: 38px;
    padding: 0 8px;
    border: 1px solid transparent;
    border-radius: 10px;
    background: none;
    color: ${colors.text};
    font-size: 14.5px;
    font-weight: 600;
  }
  button:hover:not(:disabled) {
    border-color: ${colors.border};
  }
  button[aria-pressed="true"] {
    background: ${colors.text};
    color: ${colors.onAccent};
  }
  button:disabled {
    color: ${colors.textDisabled};
    font-weight: 400;
    cursor: default;
  }
`;

export const BrandGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  ${media.desktop} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  ${media.tablet} {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

export const BrandTile = styled(Link)`
  ${pressable}
  ${card}
  padding: 16px;
  text-decoration: none;
  color: ${colors.text};
  display: flex;
  align-items: center;
  gap: 14px;
  transition: border-color 0.15s;

  &:hover {
    border-color: ${colors.primary};
  }

  div {
    min-width: 0;
  }
  strong {
    display: block;
    font-size: 15.5px;
    font-weight: 600;
  }
  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
`;
