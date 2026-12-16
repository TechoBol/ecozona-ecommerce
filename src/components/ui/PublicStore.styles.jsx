import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";
import { AffixInput } from "./components/Form.styles";
import { FilterChip, FilterChipActive } from "./components/Filterpills.styles";

const { colors, radius, media } = theme;

/* ── Tienda para clientes (catálogo, carrito, entrega) ──
   Colores del tema (los del logo): negro #1A1A1A para la tinta y las
   piezas oscuras, grises claros de fondo y el rojo EcoZona solo para las
   acciones (pagar, contadores) y la marca de la sucursal en los anillos.
   Desktop 1440 / móvil 390. Campos y modales salen de Form.styles y
   Modal.styles. */


export const shopFont = `"Bricolage Grotesque", "Poppins", sans-serif`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 4px ${colors.warningBg}; }
  50% { box-shadow: 0 0 0 8px ${colors.warningBg}; }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const pressable = css`
  cursor: pointer;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s, border-color 0.15s, color 0.15s, opacity 0.15s;

  svg {
    flex-shrink: 0;
  }
  &:active:not(:disabled) {
    transform: scale(0.97);
  }
  &:disabled {
    cursor: not-allowed;
  }
`;

const card = css`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 18px;
`;

/* =========================================================
   PÁGINA
   ========================================================= */

/* $withBar: deja lugar abajo para la barra flotante / barra de pago */
export const StorePage = styled.div`
  min-height: 100dvh;
  background: ${colors.background};
  color: ${colors.text};
  font-family: ${shopFont};
  padding-bottom: ${({ $withBar }) => ($withBar ? "120px" : "48px")};

  ${media.tablet} {
    padding-bottom: ${({ $withBar }) => ($withBar ? "110px" : "28px")};
  }
`;

export const StoreMain = styled.main`
  max-width: 1360px;
  margin: 0 auto;
  padding: 24px 40px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 22px;

  ${media.tablet} {
    padding: 4px 16px;
    gap: 14px;
  }
`;

/* =========================================================
   ENCABEZADO
   ========================================================= */

/* $hideMobile: en el carrito móvil se usa CartTopBar en su lugar */
export const StoreHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  height: 72px;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 0 max(40px, calc((100% - 1360px) / 2 + 40px));
  background: ${colors.surface};
  border-bottom: 1px solid ${colors.divider};

  ${media.tablet} {
    position: static;
    height: auto;
    /* logo a la izquierda, sucursal y cuenta a la derecha; buscador abajo */
    flex-wrap: wrap;
    gap: 12px 8px;
    padding: 14px 16px 8px;
    background: ${colors.background};
    border-bottom: none;
    ${({ $hideMobile }) => $hideMobile && "display: none;"}
  }
`;

export const Brand = styled.button`
  ${pressable}
  justify-self: start;
  padding: 0;
  border: none;
  background: none;
  font-size: 23px;
  font-weight: 700;
  font-stretch: 85%;
  letter-spacing: -0.035em;
  color: ${colors.text};

  ${media.tablet} {
    margin-right: auto;
  }

  /* "Eco" en rojo de marca, "Zona" en negro, como el logo */
  b {
    font-weight: 800;
    color: ${colors.primary};
  }
`;

export const StoreChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  font-size: 13px;
  font-weight: 600;
  color: ${colors.text};
  white-space: nowrap;
  border: 1px solid transparent;
  font-family: inherit;

  svg {
    color: ${colors.textSecondary};
  }

  ${({ $clickable }) =>
    $clickable &&
    css`
      ${pressable}
      &:hover {
        border-color: ${colors.border};
      }
    `}

  ${media.tablet} {
    justify-self: end;
    height: 30px;
    padding: 0 10px;
    font-size: 12.5px;
    background: ${colors.surface};
  }
`;

export const StoreSearch = styled.label`
  flex: 1;
  max-width: 560px;
  margin: 0 auto;
  height: 46px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 6px 0 20px;
  box-sizing: border-box;
  border: 1.5px solid ${colors.divider};
  border-radius: ${radius.pill};
  background: ${colors.background};
  color: ${colors.textSecondary};
  cursor: text;
  transition: border-color 0.15s, background 0.15s;

  &:focus-within {
    border-color: ${colors.text};
    background: ${colors.surface};
  }

  input {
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

    /* type="search": el navegador agrega su propia ✕; ya está SearchClear */
    &::-webkit-search-cancel-button,
    &::-webkit-search-decoration {
      -webkit-appearance: none;
      appearance: none;
      display: none;
    }
    &::-ms-clear {
      display: none;
    }
  }

  ${media.tablet} {
    grid-column: 1 / -1;
    order: 3;
    width: 100%;
    max-width: none;
    height: 48px;
    background: ${colors.surface};

    input {
      font-size: 16px;
    }
  }
`;

/* ✕ para limpiar la búsqueda */
export const SearchClear = styled.button`
  ${pressable}
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* Botón del carrito arriba a la derecha (solo desktop: en móvil está la barra flotante) */
export const HeaderCart = styled.button`
  ${pressable}
  position: relative;
  width: 46px;
  height: 46px;
  border: none;
  border-radius: 50%;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.tablet} {
    display: none;
  }
`;

export const CountDot = styled.span`
  position: absolute;
  top: -4px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  border: 2px solid ${({ $onDark }) => ($onDark ? colors.sidebarBg : colors.surface)};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* =========================================================
   TÍTULO DE LA PÁGINA
   ========================================================= */

export const PageHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  ${media.tablet} {
    display: none;
  }
`;

export const PageHeadMain = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const PageTitle = styled.h1`
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  font-stretch: 85%;
  letter-spacing: -0.03em;
`;

export const PageSubtitle = styled.span`
  display: block;
  font-size: 13.5px;
  color: ${colors.textSecondary};
`;

export const PageCount = styled.span`
  font-size: 13px;
  color: ${colors.textSecondary};
  white-space: nowrap;
`;

export const BackCircle = styled.button`
  ${pressable}
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: 1px solid ${colors.border};
  border-radius: 50%;
  background: ${colors.surface};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    width: 40px;
    height: 40px;
  }
`;

/* Encabezado del carrito en móvil: ‹  Tu pedido */
export const CartTopBar = styled.div`
  display: none;

  ${media.tablet} {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 64px;
    padding: 0 16px;
  }
`;

export const CartTopTitle = styled.div`
  strong {
    display: block;
    font-size: 18px;
    font-weight: 600;
  }
  small {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

/* =========================================================
   CATÁLOGO
   ========================================================= */

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  ${media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`;

/* Tarjeta de producto: foto, nombre, precio y botón juntos, separada de las demás */
export const ProductCard = styled.article`
  ${card}
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 10px 10px 12px;
  transition: border-color 0.15s, box-shadow 0.15s;

  &:hover {
    border-color: ${colors.border};
    box-shadow: 0 6px 18px ${colors.shadow};
  }

  ${media.tablet} {
    padding: 8px 8px 10px;
    border-radius: 16px;
  }

  ${({ $soldOut }) =>
    $soldOut &&
    css`
      img {
        filter: grayscale(1);
        opacity: 0.6;
      }
    `}
`;

/* Foto: abre el detalle del producto */
export const PhotoButton = styled.button`
  ${pressable}
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  margin-bottom: 2px;
  padding: 0;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background: ${colors.imagePlaceholder};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${({ $zoom }) => ($zoom ? "zoom-in" : "default")};

  &:disabled {
    cursor: default;
  }
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    mix-blend-mode: multiply; /* el fondo blanco de la foto se funde con el gris */
    transition: transform 0.25s ease;
  }
  /* con mouse, la foto se acerca un poco: avisa que se puede abrir */
  @media (hover: hover) {
    &:hover:not(:disabled) img {
      transform: scale(1.04);
    }
  }

  ${media.tablet} {
    border-radius: 10px;
  }
`;

/* "Últimas unidades" (ámbar) / "Agotado" (oscuro) sobre la foto */
export const StockBadge = styled.span`
  position: absolute;
  left: 10px;
  bottom: 10px;
  height: 26px;
  padding: 0 11px;
  border-radius: ${radius.pill};
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  ${({ $tone }) =>
    $tone === "out"
      ? css`
          background: ${colors.text};
          color: ${colors.surface};
        `
      : css`
          background: ${colors.surface};
          color: ${colors.text};
          box-shadow: inset 0 0 0 1.5px ${colors.text};
        `}
`;

export const ProductName = styled.span`
  padding: 0 4px;
  min-height: 2.7em;
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.35;
  color: ${colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  ${media.tablet} {
    font-size: 13.5px;
  }
`;

export const ProductPrice = styled.strong`
  margin-top: auto;
  padding: 0 4px;
  font-size: 21px;
  font-weight: 700;
  font-stretch: 85%;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;

  ${media.tablet} {
    font-size: 18px;
  }
`;

const addHeight = css`
  height: 40px;
  ${media.tablet} {
    height: 38px;
  }
`;

/* "+ Agregar" / "Agotado" */
export const AddButton = styled.button`
  ${pressable}
  ${addHeight}
  width: 100%;
  border: 1.5px solid ${colors.text};
  border-radius: ${radius.pill};
  background: transparent;
  color: ${colors.text};
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover:not(:disabled) {
    background: ${colors.text};
    color: ${colors.surface};
  }
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
  &:disabled {
    border-color: ${colors.border};
    color: ${colors.textDisabled};
  }
`;

/* − cantidad + (oscuro) cuando ya está en el pedido */
export const CardStepper = styled.div`
  ${addHeight}
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};

  strong {
    font-size: 14px;
  }
`;

export const CardStepButton = styled.button`
  ${pressable}
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: ${colors.onDarkBadge};
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.tablet} {
    width: 30px;
    height: 30px;
  }
`;

/* Esqueleto mientras cargan los productos */
export const SkeletonCard = styled.div`
  ${card}
  aspect-ratio: 1 / 1.5;
  background:
    linear-gradient(${colors.imagePlaceholder}, ${colors.imagePlaceholder}) 10px 10px / calc(100% - 20px) 62% no-repeat,
    ${colors.surface};
`;

/* Sin resultados / carrito vacío */
export const EmptyBlock = styled.div`
  padding: 56px 20px;
  border: 1.5px dashed ${colors.border};
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;

  > span {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: ${colors.imagePlaceholder};
    color: ${colors.text};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  strong {
    font-size: 18px;
    font-weight: 700;
  }
  p {
    margin: 0;
    max-width: 40ch;
    font-size: 14px;
    color: ${colors.textSecondary};
  }
`;

/* Barra flotante "3 productos · Bs. 31,00 · Ver pedido" */
export const FloatingCart = styled.button`
  ${pressable}
  position: fixed;
  z-index: 30;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  width: 520px;
  max-width: calc(100% - 32px);
  height: 64px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px 0 20px;
  box-sizing: border-box;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.text};
  color: ${colors.surface};
  box-shadow: 0 16px 36px ${colors.shadowStrong};
  text-align: left;

  &:active:not(:disabled) {
    transform: translateX(-50%) scale(0.98);
  }
  &:focus-visible {
    outline: 3px solid ${colors.primary};
    outline-offset: 3px;
  }

  ${media.tablet} {
    bottom: calc(16px + env(safe-area-inset-bottom));
  }
`;

export const FloatingIcon = styled.span`
  position: relative;
  display: flex;
`;

export const FloatingText = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  margin-left: 6px;

  small {
    font-size: 12.5px;
    color: ${colors.sidebarTextMuted};
  }
  strong {
    font-size: 18px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

export const FloatingAction = styled.span`
  height: 48px;
  padding: 0 24px;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  display: flex;
  align-items: center;
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
`;

/* =========================================================
   CARRITO
   ========================================================= */

export const CartLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 24px;
  align-items: start;

  ${media.desktop} {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;

  ${media.tablet} {
    gap: 12px;
  }
`;

/* La columna derecha queda fija al bajar (desktop) */
export const StickyColumn = styled(Column)`
  position: sticky;
  top: 96px;

  ${media.tablet} {
    position: static;
  }
`;

export const CartLine = styled.div`
  ${card}
  display: flex;
  gap: 14px;
  padding: 12px;
`;

export const LinePhoto = styled.span`
  width: 88px;
  height: 88px;
  flex-shrink: 0;
  border-radius: 14px;
  overflow: hidden;
  background: ${colors.imagePlaceholder};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    mix-blend-mode: multiply;
  }

  ${media.tablet} {
    width: 76px;
    height: 76px;
  }
`;

export const LineBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
`;

export const LineTop = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;

  > span {
    flex: 1;
    min-width: 0;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
  }
`;

export const LineRemove = styled.button`
  ${pressable}
  width: 32px;
  height: 32px;
  margin: -6px -6px 0 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${colors.errorBg};
    color: ${colors.errorStrong};
  }
`;

export const LineBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const LineStepper = styled.div`
  height: 38px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 3px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};

  strong {
    min-width: 24px;
    text-align: center;
    font-size: 14px;
  }
`;

/* $dark: el "+" va en oscuro */
export const LineStepButton = styled.button`
  ${pressable}
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.background)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LinePrice = styled.div`
  text-align: right;

  strong {
    font-size: 17px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  small {
    display: block;
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

/* Tarjeta con ícono redondo + 2 líneas (retiro en tienda) */
export const InfoCard = styled.div`
  ${card}
  border-radius: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;

  strong {
    display: block;
    font-size: 14px;
    font-weight: 600;
  }
  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }
`;

export const RoundIcon = styled.span`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.imagePlaceholder};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Panel = styled.section`
  ${card}
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;

  ${media.tablet} {
    padding: 16px;
  }
`;

export const PanelHead = styled.div`
  h2 {
    margin: 0;
    font-size: 19px;
    font-weight: 700;
    font-stretch: 88%;
    letter-spacing: -0.02em;
  }
  span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
`;

/* Teléfono: el input va a la izquierda, sin negrita (AffixInput va a la derecha) */
export const PhoneInput = styled(AffixInput)`
  text-align: left;
  font-weight: 400;
`;

export const PhonePrefix = styled.span`
  && {
    padding-right: 10px;
    border-right: 1px solid ${colors.border};
    font-size: 14px;
    font-weight: 600;
    color: ${colors.text};
  }
`;

export const SumRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: ${colors.textSecondary};

  span:last-child {
    color: ${colors.text};
    font-weight: ${({ $accent }) => ($accent ? 600 : 500)};
    font-variant-numeric: tabular-nums;
  }
`;

export const SumDivider = styled.div`
  height: 1px;
  background: ${colors.divider};
`;

export const SumTotal = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;

  span {
    font-size: 16px;
    font-weight: 600;
  }
  strong {
    font-size: 30px;
    font-weight: 700;
    font-stretch: 85%;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }
`;

/* Botón rojo grande. $desktopOnly: se esconde en móvil (ahí está PayBar) */
export const PayButton = styled.button`
  ${pressable}
  width: 100%;
  height: 54px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    background: ${colors.primaryHover};
  }
  &:disabled {
    opacity: 0.55;
  }

  ${({ $desktopOnly }) =>
    $desktopOnly &&
    css`
      ${media.tablet} {
        display: none;
      }
    `}

  ${({ $flex }) =>
    $flex &&
    css`
      flex: 1;
      height: 52px;
      font-size: 15px;
    `}
`;

/* Botón blanco con borde (descargar, guardar QR) */
export const OutlineButton = styled.button`
  ${pressable}
  width: 100%;
  height: 52px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }
  &:disabled {
    opacity: 0.55;
  }
`;

/* Barra fija de pago (solo móvil) */
export const PayBar = styled.div`
  display: none;

  ${media.tablet} {
    position: fixed;
    z-index: 30;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
    background: ${colors.surface};
    border-top: 1px solid ${colors.divider};
    box-shadow: 0 -8px 24px ${colors.shadow};
  }
`;

export const PayBarTotal = styled.span`
  display: flex;
  flex-direction: column;

  small {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
  strong {
    font-size: 22px;
    font-weight: 700;
    font-stretch: 85%;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
`;

/* =========================================================
   HOJA DE PAGO QR
   ========================================================= */

export const QrSheetBody = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 0 24px 24px;
  text-align: center;
  overflow-y: auto;

  ${media.tablet} {
    padding: 0 20px calc(24px + env(safe-area-inset-bottom));
  }
`;

export const QrSheetHead = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px 4px;
  box-sizing: border-box;
  text-align: left;

  strong {
    display: block;
    font-size: 19px;
    font-weight: 600;
  }
  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    padding: 0 20px 4px;
  }
`;

export const QrFrame = styled.div`
  width: 236px;
  height: 236px;
  padding: 12px;
  box-sizing: border-box;
  border: 1px solid ${colors.divider};
  border-radius: 20px;
  background: ${colors.surface};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.textDisabled};

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const Spinner = styled.span`
  width: 28px;
  height: 28px;
  border: 3px solid ${colors.divider};
  border-top-color: ${colors.text};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export const QrAmount = styled.strong`
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

/* Estado del pago. $tone: "wait" | "check" | "error" */
export const QrState = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 8px 16px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  font-size: 13.5px;
  line-height: 1.35;
  background: ${({ $tone }) => ($tone === "error" ? colors.errorBg : colors.background)};
  color: ${({ $tone }) => ($tone === "error" ? colors.errorStrong : colors.textSecondary)};

  i {
    width: 10px;
    height: 10px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({ $tone }) => ($tone === "error" ? colors.primary : colors.warning)};
    ${({ $tone }) =>
      $tone !== "error" &&
      css`
        animation: ${pulse} 1.6s ease-in-out infinite;
      `}
  }
`;

export const QrNote = styled.small`
  font-size: 12px;
  color: ${colors.textDisabled};
`;

/* Link de texto ("Verificar pago", "Generar un QR nuevo") */
export const TextLink = styled.button`
  ${pressable}
  height: 40px;
  padding: 0 12px;
  border: none;
  border-radius: ${radius.pill};
  background: transparent;
  color: ${colors.text};
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:disabled {
    opacity: 0.5;
  }
`;

/* =========================================================
   COMPRA LISTA
   ========================================================= */

export const DoneWrap = styled.div`
  /* compacto: va debajo del encabezado de la tienda, así que no ocupa toda la
     pantalla; los botones quedan justo después del resumen, a la vista */
  box-sizing: border-box;
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  padding: 24px 0 calc(16px + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;

  ${media.tablet} {
    padding-top: 8px;
    gap: 14px;
  }
`;

export const DoneIcon = styled.span`
  width: 68px;
  height: 68px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.tealBg};
  color: ${colors.teal};
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.tablet} {
    width: 56px;
    height: 56px;
  }
`;

export const DoneTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  h1 {
    margin: 0;
    font-size: 26px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  span {
    font-size: 14px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    h1 {
      font-size: 23px;
    }
  }
`;

export const DoneCard = styled.div`
  ${card}
  width: 100%;
  box-sizing: border-box;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
`;

export const DoneCode = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
  strong {
    font-size: 18px;
    letter-spacing: 0.02em;
  }
`;

export const DoneRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  strong {
    display: block;
    font-size: 14px;
    font-weight: 600;
  }
  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }
`;

export const DoneTotal = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px dashed ${colors.border};

  span {
    font-size: 14px;
    font-weight: 600;
  }
  strong {
    font-size: 19px;
    font-weight: 700;
  }
`;

/* en celulares angostos "Descargar recibo" → "Recibo" para que no se parta */
export const DoneLong = styled.span`
  @media (max-width: 359px) {
    display: none;
  }
`;
export const DoneShort = styled.span`
  display: none;
  @media (max-width: 359px) {
    display: inline;
  }
`;

export const DoneActions = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  /* "Seguir comprando" ocupa la fila entera; los otros dos van lado a lado */
  & > :first-child,
  & > :nth-child(2):last-child {
    grid-column: 1 / -1;
  }
  button {
    height: 50px;
    font-size: 14.5px;
  }
`;

/* =========================================================
   SELECTOR DE SUCURSAL (ecommerce)
   ========================================================= */

export const LocationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const LocationOption = styled.button`
  ${pressable}
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid ${({ $active }) => ($active ? colors.text : colors.border)};
  border-radius: 16px;
  background: ${({ $active }) => ($active ? colors.surfaceHover : colors.surface)};
  color: ${colors.text};
  text-align: left;

  &:hover {
    border-color: ${colors.text};
  }

  > span:first-child {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${colors.background};
    color: ${colors.textSecondary};
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const LocationText = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-size: 14.5px;
    font-weight: 600;
  }
  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const LocationDistance = styled.span`
  flex-shrink: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: ${colors.textSecondary};
`;

export const NearestButton = styled.button`
  ${pressable}
  height: 44px;
  border: 1px dashed ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 13.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }
  &:disabled {
    color: ${colors.textDisabled};
  }
`;

/* =========================================================
   ENTREGA (ecommerce): domicilio / retiro y mapa
   ========================================================= */

/* Selector de dos opciones: Envío a domicilio | Retiro en tienda */
export const DeliveryToggle = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  border-radius: ${radius.pill};
  background: ${colors.background};
`;

export const DeliveryOption = styled.button`
  ${pressable}
  height: 42px;
  border: none;
  border-radius: ${radius.pill};
  background: ${({ $active }) => ($active ? colors.text : "transparent")};
  color: ${({ $active }) => ($active ? colors.surface : colors.textSecondary)};
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover:not(:disabled) {
    color: ${({ $active }) => ($active ? colors.surface : colors.text)};
  }
`;

/* Dirección elegida (o botón para elegirla) */
export const DeliveryPoint = styled.button`
  ${pressable}
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px ${({ $empty }) => ($empty ? "dashed" : "solid")} ${({ $invalid }) => ($invalid ? colors.error : colors.border)};
  border-radius: 16px;
  background: ${colors.surface};
  color: ${colors.text};
  text-align: left;

  &:hover {
    border-color: ${colors.text};
  }

  > span:nth-child(2) {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  strong {
    font-size: 14px;
    font-weight: 600;
  }
  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }
`;

/* El mapa necesita un alto real: el contenedor de Leaflet va en absoluto
   (inset 0) dentro de una caja con alto fijo. Con height:auto + 100% el
   mapa medía 0 px en el celular. */
export const MapBox = styled.div`
  position: relative;
  flex-shrink: 0;
  height: min(56dvh, 460px);
  margin: 0 24px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid ${colors.divider};
  /* Leaflet maneja sus propios gestos (arrastrar, pellizcar) */
  touch-action: none;

  > div:first-child {
    position: absolute;
    inset: 0;
  }

  /* móvil: el mapa ocupa lo que sobra de la hoja (92dvh) tras el título,
     la leyenda y el pie (~320px), así "Confirmar" siempre queda a la vista */
  ${media.tablet} {
    height: clamp(220px, calc(92dvh - 320px), 520px);
    margin: 0 12px;
    border-radius: 16px;
  }
`;

export const MapLocateButton = styled.button`
  ${pressable}
  position: absolute;
  z-index: 500;
  right: 12px;
  bottom: 12px;
  height: 40px;
  padding: 0 14px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  box-shadow: 0 4px 14px ${colors.shadowStrong};
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
`;

/* Leyenda de anillos bajo el mapa: ● hasta 5 km · Bs 10 */
export const ZoneLegend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 10px 24px 0;
  font-size: 12px;
  color: ${colors.textSecondary};

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }
  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  b {
    color: ${colors.text};
    font-weight: 600;
  }

  ${media.tablet} {
    padding: 10px 16px 0;
  }
`;

export const MapFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 24px 22px;

  ${media.tablet} {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
  }
`;

/* Resultado de la cotización: ícono de estado + costo y distancia.
   $tone: "ok" | "out" | "idle" */
export const MapQuote = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 16px;
  background: ${({ $tone }) =>
    $tone === "ok" ? colors.successBg : $tone === "out" ? colors.errorBg : colors.background};

  > span:first-child {
    width: 38px;
    height: 38px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${colors.surface};
    color: ${({ $tone }) =>
      $tone === "ok" ? colors.success : $tone === "out" ? colors.error : colors.textSecondary};
    display: flex;
    align-items: center;
    justify-content: center;
  }

  > div {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  strong {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.25;
    color: ${({ $tone }) => ($tone === "out" ? colors.error : colors.text)};
  }
  small {
    font-size: 12.5px;
    line-height: 1.35;
    color: ${colors.textSecondary};
  }
`;

/* Botón del pie del mapa: compacto en desktop, ancho completo en móvil */
export const MapConfirmButton = styled(PayButton)`
  width: auto;
  flex-shrink: 0;
  height: 48px;
  padding: 0 26px;
  font-size: 15px;
  white-space: nowrap;

  ${media.tablet} {
    width: 100%;
    height: 52px;
  }
`;

/* =========================================================
   FILTROS DEL CATÁLOGO (sobre Filterpills, con la tinta de la tienda)
   ========================================================= */

const shopChips = css`
  && {
    height: 38px;
    border: 1.5px solid ${colors.border};
    background: transparent;
    color: ${colors.text};
    font-weight: 600;
    animation: none;
  }
  &&:hover {
    border-color: ${colors.text};
  }
  &&:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
  ${({ $on }) =>
    $on &&
    css`
      && {
        border-color: ${colors.text};
        background: ${colors.text};
        color: ${colors.surface};
      }
    `}
`;

export const ShopChip = styled(FilterChip)`
  ${shopChips}
`;

export const ShopChipActive = styled(FilterChipActive)`
  ${shopChips}
`;
