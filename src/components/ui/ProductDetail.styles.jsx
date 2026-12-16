import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Detalle de producto ──
   Desktop: la página mide exactamente el alto de la pantalla. La foto
   ocupa el alto disponible y se ve completa (contain), así nunca genera
   scroll sin importar su tamaño. Si la info es larga, scrollea solo la tarjeta.
   Móvil: página normal con la cantidad + "Añadir" fijos abajo. */

export const DetailPage = styled.div`
  height: 100dvh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 32px;
  background: ${colors.background};
  overflow: hidden;

  ${media.tablet} {
    height: auto;
    min-height: 100dvh;
    overflow: visible;
    gap: 14px;
    /* abajo: lugar para la barra fija de cantidad + añadir */
    padding: 4px 16px calc(100px + env(safe-area-inset-bottom));
  }
`;

/* Volver + "Inventario / Nombre".
   $public: catálogo público (sin barra superior) → también se ve en móvil */
export const DetailTop = styled.nav`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: ${colors.textSecondary};

  > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  strong {
    font-weight: 500;
    color: ${colors.text};
  }

  ${media.tablet} {
    display: ${({ $public }) => ($public ? "flex" : "none")};
    padding-top: 12px;
  }
`;

export const DetailGrid = styled.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 24px;

  ${media.tablet} {
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
`;

/* ---------- Foto ---------- */

export const PhotoBox = styled.div`
  position: relative;
  min-height: 0;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid ${colors.divider};
  background: ${colors.surface};

  ${media.tablet} {
    height: min(300px, 42dvh);
  }
`;

/* La foto entra completa: nunca se recorta ni estira la página */
export const Photo = styled.img`
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
`;

export const PhotoEmpty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${colors.textDisabled};
`;

/* Botón de lupa en la esquina de la foto */
export const ZoomButton = styled.button`
  all: unset;
  position: absolute;
  right: 14px;
  bottom: 14px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px ${colors.shadow};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
`;

/* ---------- Tarjeta de información ---------- */

export const InfoCard = styled.section`
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid ${colors.divider};
  background: ${colors.surface};

  ${media.tablet} {
    overflow: visible;
    border: none;
    background: transparent;
  }
`;

/* Si la descripción es larga, scrollea solo esta parte */
export const InfoBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 28px 28px 12px;
  display: flex;
  flex-direction: column;
  gap: 18px;

  ${media.tablet} {
    overflow: visible;
    padding: 0 2px;
    gap: 14px;
  }
`;

export const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

/* $dark: la línea (más específica que la marca) */
export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: ${radius.pill};
  font-size: 12.5px;
  font-weight: 500;
  border: 1px solid ${({ $dark }) => ($dark ? colors.sidebarBg : colors.border)};
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.surface)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};
`;

export const NameBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  > h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: ${colors.text};
    /* los nombres vienen en mayúsculas: se muestran como oración */
    text-transform: lowercase;

    &::first-letter {
      text-transform: uppercase;
    }
  }

  > span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    > h1 {
      font-size: 22px;
    }
  }
`;

export const PriceLine = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;

  > strong {
    font-size: 34px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${colors.text};
  }

  > span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    > strong {
      font-size: 28px;
    }
  }
`;

/* Stock disponible. $empty: sin stock (rojo) · $low: pocas unidades (amarillo) */
export const StockNote = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 16px;
  font-size: 13.5px;
  color: ${colors.text};
  background: ${colors.tealBg};

  > svg {
    flex-shrink: 0;
    color: ${colors.teal};
  }

  ${({ $low }) =>
    $low &&
    css`
      background: ${colors.warningBg};
      > svg {
        color: ${colors.warningStrong};
      }
    `}

  ${({ $empty }) =>
    $empty &&
    css`
      background: ${colors.primaryBg};
      > svg {
        color: ${colors.errorStrong};
      }
    `}
`;

export const DescriptionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  > span {
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }

  > p {
    margin: 0;
    font-size: 14px;
    line-height: 1.55;
    color: ${colors.text};
    white-space: pre-line;
  }
`;

/* Cantidad + Añadir: abajo de la tarjeta (desktop) o fijo abajo (móvil) */
export const BuyBar = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 28px 24px;
  border-top: 1px solid ${colors.divider};

  ${media.tablet} {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 50;
    gap: 10px;
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
    background: ${colors.surface};
    border-top: 1px solid ${colors.border};
    box-shadow: 0 -8px 24px ${colors.shadow};
  }
`;

/* [ − ] 1 [ + ] */
export const QtyStepper = styled.div`
  flex-shrink: 0;
  height: 52px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 5px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};

  > span {
    min-width: 36px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: ${colors.text};
  }
`;

/* $dark: el botón "+" */
export const QtyButton = styled.button`
  all: unset;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.surfaceHover)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};
  -webkit-tap-highlight-color: transparent;

  &:active:not(:disabled) {
    transform: scale(0.92);
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;

/* Mensaje de página completa (cargando / error) */
export const DetailState = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  text-align: center;
  font-size: 14px;
  color: ${colors.textSecondary};

  strong {
    font-size: 16px;
    font-weight: 600;
    color: ${colors.text};
  }
`;

/* ---------- Foto en grande ---------- */

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const PhotoViewer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.88);
  animation: ${fadeIn} 0.15s ease;
  cursor: zoom-out;

  > img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 12px;
  }

  > button {
    position: absolute;
    top: calc(16px + env(safe-area-inset-top));
    right: 16px;
  }
`;

/* Precio mayorista (solo vendedor): "Precio mayorista · Bs. 8,00 c/u desde 5 unidades" */
export const WholesaleNote = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  padding: 10px 14px;
  border-radius: ${radius.md};
  background: ${colors.tealBg};
  font-size: 13px;
  color: ${colors.textSecondary};

  strong {
    font-weight: 700;
    color: ${colors.teal};
  }

  b {
    font-weight: 600;
    color: ${colors.text};
  }
`;