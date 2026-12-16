import styled from "styled-components";
import { colors, media, fonts, card, displayType, soft } from "./tokens";

/* ── Portada ── */

export const Hero = styled.section`
  ${card}
  border-radius: 28px;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 260px;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
    border-radius: 22px;
  }
`;

export const HeroCopy = styled.div`
  padding: 32px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;

  h1 {
    ${displayType}
    margin: 0;
    font-size: clamp(30px, 3.4vw, 42px);
    line-height: 1.04;
    font-weight: 800;
  }
  h1 span {
    display: block;
    color: ${colors.primary};
  }
  p {
    margin: 0;
    max-width: 400px;
    font-size: 16px;
    line-height: 1.55;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    padding: 22px 20px 20px;
    gap: 14px;

    p {
      font-size: 15.5px;
    }
  }
`;

export const HeroActions = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 4px;

  ${media.tablet} {
    gap: 10px;

    > * {
      flex: 1 1 0;
      min-width: 0;
      padding: 0 12px;
    }
  }
`;

/* Lado derecho: fotos reales de productos (las que cargan) */
export const HeroArt = styled.div`
  position: relative;
  background: ${soft};
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 4px;
  min-height: 0;

  ${media.tablet} {
    height: 170px;
  }
`;

export const HeroTile = styled.div`
  position: relative;
  min-height: 0;
  overflow: hidden;
  background: ${colors.surface};
  display: ${({ $hidden }) => ($hidden ? "none" : "block")};
  grid-column: ${({ $wide }) => ($wide ? "1 / -1" : "auto")};
  grid-row: ${({ $tall }) => ($tall ? "1 / -1" : "auto")};

  /* la foto no define el alto de la fila */
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

/* Sin fotos: los anillos de envío sobre el rojo de marca */
export const HeroRings = styled.div`
  position: absolute;
  inset: 0;
  background: ${colors.primary};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: ${colors.onAccent};

  svg {
    width: min(70%, 300px);
    height: auto;
  }
  p {
    margin: 0;
    padding: 0 12px;
    font-size: 14px;
    font-weight: 600;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 18px;
  }

  ${media.tablet} {
    gap: 10px;

    svg {
      width: auto;
      height: 105px;
    }
    p {
      font-size: 12.5px;
      gap: 4px 12px;
    }
  }
`;

export const Perks = styled.ul`
  margin: 0;
  padding: 0 8px;
  list-style: none;
  display: flex;
  justify-content: space-between;
  gap: 20px;

  li {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  li > span {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${colors.surface};
    border: 1px solid ${colors.divider};
    color: ${colors.text};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  strong {
    display: block;
    font-size: 14.5px;
    font-weight: 600;
  }
  small {
    font-size: 13.5px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    padding: 0;
    flex-direction: column;
    gap: 12px;
  }
`;

export const OfferStrip = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 24px;
  border-radius: 20px;
  background: ${colors.text};
  color: ${colors.onAccent};
  text-decoration: none;
  font-family: ${fonts.body};

  strong {
    ${displayType}
    color: ${colors.onAccent};
    font-size: 22px;
  }
  small {
    display: block;
    font-size: 14px;
    opacity: 0.75;
  }
  b {
    flex-shrink: 0;
    height: 42px;
    padding: 0 20px;
    border-radius: 999px;
    background: ${colors.primary};
    display: flex;
    align-items: center;
    font-size: 14px;
  }

  ${media.tablet} {
    padding: 16px 18px;

    strong {
      font-size: 18px;
    }
  }
`;
