import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";

const { colors, media } = theme;

/* ── Portada del ecommerce ──
   Blanco y gris con el rojo EcoZona como color fuerte: barra de líneas,
   portada con bloque rojo (los anillos de envío), tarjetas de líneas,
   franja de beneficios y encabezados de sección. */

const pressable = css`
  cursor: pointer;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s;

  svg {
    flex-shrink: 0;
  }
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
`;

const scrollRow = css`
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  /* con mouse se puede arrastrar (ver useDragScroll) */
  @media (hover: hover) and (pointer: fine) {
    cursor: grab;
  }
`;

/* =========================================================
   BARRA DE LÍNEAS (bajo el encabezado)
   ========================================================= */

export const LineNav = styled.nav`
  position: sticky;
  top: 72px;
  z-index: 19;
  background: ${colors.surface};
  border-bottom: 1px solid ${colors.divider};

  ${media.tablet} {
    position: static;
    background: ${colors.background};
    border-bottom: none;
  }
`;

export const LineNavInner = styled.div`
  ${scrollRow}
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 40px;
  box-sizing: border-box;
  display: flex;
  gap: 6px;

  ${media.tablet} {
    padding: 0 16px;
  }
`;

export const LineTab = styled.button`
  ${pressable}
  position: relative;
  flex-shrink: 0;
  height: 50px;
  padding: 0 14px;
  border: none;
  background: none;
  color: ${({ $active }) => ($active ? colors.primary : colors.text)};
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;

  &::after {
    content: "";
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 0;
    height: 3px;
    border-radius: 3px 3px 0 0;
    background: ${({ $active }) => ($active ? colors.primary : "transparent")};
  }
  &:hover {
    color: ${colors.primary};
  }

  ${media.tablet} {
    height: 44px;
    padding: 0 12px;
    font-size: 13.5px;
  }
`;

/* =========================================================
   PORTADA
   ========================================================= */

export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  min-height: 380px;
  border-radius: 28px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};

  ${media.desktop} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  }
  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
    border-radius: 22px;
  }
`;

export const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
  padding: 48px 0 40px 52px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;

  ${media.desktop} {
    padding: 36px 0 32px 36px;
  }
  ${media.tablet} {
    padding: 24px 20px 20px;
    gap: 14px;
  }
`;

export const HeroTitle = styled.h1`
  margin: 0;
  font-size: clamp(38px, 4.4vw, 64px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.035em;
  color: ${colors.text};

  /* segunda línea en rojo, como la marca */
  span {
    display: block;
    color: ${colors.primary};
  }

  ${media.tablet} {
    font-size: 34px;
  }
`;

export const HeroLead = styled.p`
  margin: 0;
  max-width: 40ch;
  font-size: 16px;
  line-height: 1.5;
  color: ${colors.textSecondary};

  strong {
    color: ${colors.text};
  }

  ${media.tablet} {
    font-size: 14.5px;
  }
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const HeroPrimary = styled.button`
  ${pressable}
  height: 50px;
  padding: 0 26px;
  border: none;
  border-radius: 14px;
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 10px;

  &:hover {
    background: ${colors.primaryHover};
  }

  ${media.tablet} {
    flex: 1;
    justify-content: center;
    height: 48px;
  }
`;

export const HeroSecondary = styled.button`
  ${pressable}
  height: 50px;
  padding: 0 22px;
  border: 1.5px solid ${colors.border};
  border-radius: 14px;
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &:hover {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    display: none;
  }
`;

/* Fila de datos bajo los botones: envío · retiro · QR */
export const HeroFacts = styled.ul`
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 22px;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13.5px;
    font-weight: 600;
    color: ${colors.text};
  }
  svg {
    color: ${colors.primary};
  }

  ${media.tablet} {
    gap: 8px 16px;

    li {
      font-size: 12.5px;
    }
  }
`;

/* Bloque rojo en diagonal con los anillos de envío */
export const HeroArt = styled.div`
  position: relative;
  min-height: 100%;
  background: ${colors.primary};
  clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 14%;

  svg {
    width: min(300px, 80%);
    height: auto;
  }

  ${media.tablet} {
    min-height: 0;
    clip-path: polygon(0 22%, 100% 0, 100% 100%, 0 100%);
    padding: 40px 16px 16px;
    justify-content: space-between;
    align-items: flex-end;
    gap: 12px;

    svg {
      display: none;
    }
  }
`;

/* Sello blanco redondo: "Envío desde Bs 10" */
export const HeroBadge = styled.span`
  position: absolute;
  top: 28px;
  right: 28px;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: ${colors.surface};
  color: ${colors.text};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.1;

  small {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
  strong {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  i {
    width: 18px;
    height: 3px;
    margin-top: 6px;
    border-radius: 2px;
    background: ${colors.primary};
  }

  ${media.tablet} {
    position: static;
    flex-shrink: 0;
    width: 84px;
    height: 84px;

    strong {
      font-size: 19px;
    }
    small {
      font-size: 11px;
    }
  }
`;

/* Leyenda de anillos dentro del bloque rojo */
export const HeroRingLegend = styled.ul`
  position: absolute;
  left: 30%;
  bottom: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 18px;
  color: ${colors.onAccent};

  li {
    display: flex;
    flex-direction: column;
    font-size: 12px;
    opacity: 0.85;
  }
  strong {
    font-size: 16px;
    opacity: 1;
  }

  ${media.tablet} {
    position: static;
    order: -1;
    gap: 14px;
  }
`;

/* =========================================================
   TARJETAS DE LÍNEAS
   ========================================================= */

export const LineCards = styled.div`
  ${scrollRow}
  display: grid;
  grid-auto-flow: column;
  /* ancho fijo cómodo: foto + nombre + "63 productos" en una línea + flecha */
  grid-auto-columns: minmax(260px, 1fr);
  gap: 14px;
  padding: 2px;

  ${media.tablet} {
    grid-auto-columns: min(78vw, 280px);
    gap: 10px;
    margin: 0 -16px;
    padding: 2px 16px;
  }
`;

export const LineCard = styled.button`
  ${pressable}
  position: relative;
  min-height: 112px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px 14px 14px;
  border: 1px solid ${colors.divider};
  border-radius: 18px;
  background: ${colors.surface};
  color: ${colors.text};
  text-align: left;

  &:hover {
    border-color: ${colors.border};
    box-shadow: 0 6px 18px ${colors.shadow};
  }
`;

export const LineThumb = styled.span`
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 14px;
  overflow: hidden;
  background: ${colors.primaryBg};
  color: ${colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    mix-blend-mode: multiply;
  }
`;

export const LineCardText = styled.span`
  flex: 1;
  min-width: 0;
  /* aire para la flecha roja de la esquina */
  padding-right: 28px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 15.5px;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
    white-space: nowrap;
  }
`;

export const RedArrow = styled.span`
  position: absolute;
  right: 14px;
  bottom: 14px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: ${colors.primary};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* =========================================================
   ENCABEZADO DE SECCIÓN: "Productos ............ Ver todo"
   ========================================================= */

export const SectionHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;

  h2 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  small {
    margin-left: 10px;
    font-size: 13.5px;
    font-weight: 500;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    h2 {
      font-size: 19px;
    }
  }
`;

export const SectionLink = styled.button`
  ${pressable}
  flex-shrink: 0;
  padding: 4px 0;
  border: none;
  background: none;
  color: ${colors.primary};
  font-size: 14px;
  font-weight: 700;
`;

/* =========================================================
   FRANJA DE BENEFICIOS
   ========================================================= */

export const Perks = styled.ul`
  margin: 0;
  padding: 22px 8px;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-radius: 20px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};

  li {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 4px 22px;
  }
  li + li {
    border-left: 1px solid ${colors.divider};
  }
  svg {
    flex-shrink: 0;
    color: ${colors.primary};
  }
  strong {
    display: block;
    font-size: 14px;
    font-weight: 700;
  }
  small {
    display: block;
    margin-top: 2px;
    font-size: 12.5px;
    line-height: 1.4;
    color: ${colors.textSecondary};
  }

  ${media.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 18px;

    li:nth-child(3) {
      border-left: none;
    }
  }
  ${media.tablet} {
    padding: 16px 4px;
    row-gap: 16px;

    li {
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      padding: 2px 14px;
    }
    strong {
      font-size: 13px;
    }
    small {
      font-size: 11.5px;
    }
  }
`;

/* Buscador: botón redondo oscuro a la derecha (como lupa) */
export const SearchGo = styled.span`
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.text};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* Logo: bolsa + EcoZona */
export const LogoMark = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;

  svg {
    width: 30px;
    height: 36px;
  }
  > span {
    display: flex;
    flex-direction: column;
    line-height: 1;
    text-align: left;
  }
  small {
    margin-top: 4px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    svg {
      width: 26px;
      height: 31px;
    }
    small {
      display: none;
    }
  }
`;


/* Sección de productos (destino de "Ver productos") */
export const ProductsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  scroll-margin-top: 136px;

  ${media.tablet} {
    gap: 12px;
    scroll-margin-top: 12px;
  }
`;

/* =========================================================
   VISOR DE FOTO DEL PRODUCTO
   ========================================================= */

const viewerIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const viewerUp = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: none; }
`;

export const Viewer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 64px 24px 24px;
  box-sizing: border-box;
  background: rgba(15, 15, 15, 0.9);
  animation: ${viewerIn} 0.15s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${media.tablet} {
    padding: calc(60px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));
    gap: 12px;
  }
`;

/* La foto ocupa lo que sobra arriba del panel */
export const ViewerPhoto = styled.figure`
  flex: 1;
  min-height: 0;
  width: 100%;
  max-width: 980px;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${viewerUp} 0.2s ease;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 16px;
    background: ${colors.surface};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ViewerClose = styled.button`
  ${pressable}
  position: absolute;
  top: calc(14px + env(safe-area-inset-top));
  right: 14px;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.24);
  }
`;

/* Panel de abajo: nombre, precio y botón de la tarjeta */
export const ViewerPanel = styled.div`
  width: 100%;
  max-width: 560px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  align-items: center;
  gap: 8px 16px;
  padding: 14px 14px 14px 20px;
  border-radius: 20px;
  background: ${colors.surface};
  color: ${colors.text};

  > div:first-child {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  span {
    font-size: 14.5px;
    font-weight: 500;
    line-height: 1.35;
  }
  strong {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  small {
    font-size: 12.5px;
    font-weight: 600;
    color: ${colors.primary};
  }

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    padding: 14px;
  }
`;
