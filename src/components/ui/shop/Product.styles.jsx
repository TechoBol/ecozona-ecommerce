import styled, { css, keyframes } from "styled-components";
import { colors, media, fonts, pressable, card, inkButton } from "./tokens";

/* ── Tarjeta de producto (todas las páginas de la tienda) ──
   Foto con corazón arriba a la derecha y etiqueta (-X% / Nuevo) a la
   izquierda; nombre, precio, una línea de detalle y "Agregar al carrito",
   que se vuelve − 2 + cuando ya está en el carrito. */

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 4 }) => $cols}, minmax(0, 1fr));
  gap: 20px;

  ${media.desktop} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  ${media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
`;

export const Card = styled.article`
  ${card}
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 10px 28px ${colors.shadow};
  }

  ${({ $muted }) =>
    $muted &&
    css`
      img {
        filter: grayscale(1);
        opacity: 0.6;
      }
    `}

  ${media.tablet} {
    padding: 8px;
    border-radius: 16px;
  }
`;

export const Photo = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 14px;
  overflow: hidden;
  background: ${colors.imagePlaceholder};
  color: ${colors.textDisabled};
  margin-bottom: 10px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
  &:hover img {
    transform: scale(1.04);
  }

  ${media.tablet} {
    border-radius: 12px;
    margin-bottom: 6px;
  }
`;

/* Toda la foto abre la vista rápida */
export const PhotoButton = styled.button`
  ${pressable}
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-in;
`;

const pop = keyframes`
  0% { transform: scale(1); }
  40% { transform: scale(1.25); }
  100% { transform: scale(1); }
`;

export const Heart = styled.button`
  ${pressable}
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: ${colors.surface};
  color: ${({ $on }) => ($on ? colors.primary : colors.textSecondary)};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s;

  &:hover {
    color: ${({ $on }) => ($on ? colors.primary : colors.text)};
  }
  svg {
    fill: ${({ $on }) => ($on ? colors.primary : "none")};
  }
  ${({ $on }) =>
    $on &&
    css`
      svg {
        animation: ${pop} 0.3s ease;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    svg {
      animation: none;
    }
  }

  ${media.tablet} {
    top: 6px;
    right: 6px;
    width: 34px;
    height: 34px;
  }
`;

const tagTones = {
  offer: css`
    background: ${colors.primary};
    color: ${colors.onAccent};
  `,
  new: css`
    background: ${colors.surface};
    color: ${colors.text};
  `,
  out: css`
    background: ${colors.text};
    color: ${colors.surface};
  `,
};

export const Tag = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  height: 24px;
  padding: 0 8px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  ${({ $tone }) => tagTones[$tone] || tagTones.offer}

  ${media.tablet} {
    top: 8px;
    left: 8px;
    height: 22px;
    padding: 0 8px;
    font-size: 11.5px;
  }
`;

export const Name = styled.h3`
  margin: 0;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.3;
  color: ${colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.6em;

  a {
    color: inherit;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  a:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
    border-radius: 4px;
  }

  ${media.tablet} {
    font-size: 13.5px;
  }
`;

export const PriceRow = styled.div`
  margin-top: auto;
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Price = styled.strong`
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  color: ${({ $offer }) => ($offer ? colors.primary : colors.text)};

  ${media.tablet} {
    font-size: 17px;
  }
`;

export const ListPrice = styled.s`
  font-size: 13.5px;
  color: ${colors.textSecondary};
  font-variant-numeric: tabular-nums;

  ${media.tablet} {
    font-size: 12px;
  }
`;

export const Meta = styled.small`
  font-size: 12.5px;
  color: ${({ $warn }) => ($warn ? colors.errorStrong : colors.textSecondary)};
  min-height: 1.4em;

  ${media.tablet} {
    font-size: 11.5px;
  }
`;

export const AddButton = styled.button`
  ${inkButton}
  width: 100%;
  height: 44px;
  margin-top: 8px;
  border-radius: 12px;
  font-size: 14.5px;

  ${media.tablet} {
    height: 40px;
    font-size: 13px;
    padding: 0 8px;
  }
`;

export const Stepper = styled.div`
  height: 44px;
  margin-top: 8px;
  border: 1.5px solid ${colors.text};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;

  strong {
    font-size: 16px;
    font-variant-numeric: tabular-nums;
  }

  button {
    ${pressable}
    width: 44px;
    height: 100%;
    border: none;
    background: none;
    color: ${colors.text};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  button:hover {
    background: ${colors.surfaceHover};
  }

  ${media.tablet} {
    height: 40px;
    button {
      width: 38px;
    }
  }
`;

const shimmer = keyframes`
  from { background-position: -400px 0; }
  to { background-position: 400px 0; }
`;

export const Skeleton = styled.div`
  ${card}
  aspect-ratio: 0.68;
  background: linear-gradient(90deg, ${colors.surface} 0%, ${colors.surfaceHover} 50%, ${colors.surface} 100%);
  background-size: 800px 100%;
  animation: ${shimmer} 1.4s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/* Precio grande (oferta destacada, producto destacado) */
export const BigPrice = styled.strong`
  font-family: ${fonts.body};
  font-size: 30px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${({ $offer }) => ($offer ? colors.primary : colors.text)};
`;
