import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";
import { AffixInput } from "./components/Form.styles";

const { colors, radius, media } = theme;

/* ── Tienda para clientes (inventario y carrito públicos) ──
   Pensada para el cliente final: más aire, fotos grandes y un solo
   botón rojo por pantalla. Desktop 1440 / móvil 390.
   Campos y modales salen de Form.styles y Modal.styles. */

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
  border-radius: 20px;
`;

/* =========================================================
   PÁGINA
   ========================================================= */

/* $withBar: deja lugar abajo para la barra flotante / barra de pago */
export const StorePage = styled.div`
  min-height: 100dvh;
  background: ${colors.background};
  color: ${colors.text};
  padding-bottom: ${({ $withBar }) => ($withBar ? "120px" : "40px")};

  ${media.tablet} {
    padding-bottom: ${({ $withBar }) => ($withBar ? "110px" : "28px")};
  }
`;

export const StoreMain = styled.main`
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 40px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 18px;

  ${media.tablet} {
    padding: 4px 12px;
    gap: 12px;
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
  gap: 24px;
  padding: 0 40px;
  background: ${colors.surface};
  border-bottom: 1px solid ${colors.divider};

  ${media.tablet} {
    position: static;
    height: auto;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 12px;
    padding: 14px 16px 6px;
    background: ${colors.background};
    border-bottom: none;
    ${({ $hideMobile }) => $hideMobile && "display: none;"}
  }
`;

export const Brand = styled.button`
  ${pressable}
  padding: 0;
  border: none;
  background: none;
  font-size: 20px;
  letter-spacing: -0.03em;
  color: ${colors.text};

  b {
    font-style: italic;
  }
`;

export const StoreChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  font-size: 12.5px;
  color: ${colors.textSecondary};
  white-space: nowrap;

  ${media.tablet} {
    justify-self: end;
    height: 28px;
    padding: 0 10px;
    font-size: 12px;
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
  gap: 10px;
  padding: 0 8px 0 18px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surfaceHover};
  color: ${colors.textDisabled};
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
    font-size: 14.5px;
    color: ${colors.text};

    &::placeholder {
      color: ${colors.textDisabled};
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
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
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
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 14px;

  ${media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`;

export const ProductCard = styled.article`
  ${card}
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 8px 8px 10px;
  min-width: 0;
  ${({ $soldOut }) => $soldOut && "opacity: 0.72;"}
`;

/* Foto: abre el detalle del producto */
export const PhotoButton = styled.button`
  ${pressable}
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 0.86;
  padding: 0;
  border: none;
  border-radius: 16px;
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
  }
`;

/* "Últimas unidades" (ámbar) / "Agotado" (oscuro) sobre la foto */
export const StockBadge = styled.span`
  position: absolute;
  left: 8px;
  top: 8px;
  height: 24px;
  padding: 0 10px;
  border-radius: ${radius.pill};
  display: inline-flex;
  align-items: center;
  font-size: 11.5px;
  font-weight: 600;
  ${({ $tone }) =>
    $tone === "out"
      ? css`
          background: ${colors.sidebarBg};
          color: ${colors.onAccent};
        `
      : css`
          background: ${colors.warningBg};
          color: ${colors.warningStrong || "#8A5A00"};
        `}
`;

export const ProductName = styled.span`
  padding: 0 4px;
  min-height: 2.6em;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  ${media.tablet} {
    font-size: 13px;
  }
`;

export const ProductPrice = styled.strong`
  margin-top: auto;
  padding: 0 4px;
  font-size: 18px;
  font-weight: 700;

  ${media.tablet} {
    font-size: 17px;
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
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 13.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }
  &:disabled {
    background: ${colors.background};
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
  height: 300px;
  background: linear-gradient(90deg, ${colors.surface} 0%, ${colors.surfaceHover} 50%, ${colors.surface} 100%);

  ${media.tablet} {
    height: 260px;
  }
`;

/* Sin resultados / carrito vacío */
export const EmptyBlock = styled.div`
  ${card}
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;

  > span {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: ${colors.background};
    color: ${colors.textSecondary};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  strong {
    font-size: 16px;
    font-weight: 600;
  }
  p {
    margin: 0;
    font-size: 13.5px;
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
  height: 60px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px 0 18px;
  box-sizing: border-box;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  box-shadow: 0 14px 34px ${colors.shadowStrong};
  text-align: left;

  &:active:not(:disabled) {
    transform: translateX(-50%) scale(0.98);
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
    font-size: 12px;
    opacity: 0.65;
  }
  strong {
    font-size: 16px;
  }
`;

export const FloatingAction = styled.span`
  height: 44px;
  padding: 0 22px;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  display: flex;
  align-items: center;
  font-size: 15px;
  font-weight: 600;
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
  border-radius: 18px;
  display: flex;
  gap: 12px;
  padding: 12px;
`;

export const LinePhoto = styled.span`
  width: 84px;
  height: 84px;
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
  }

  ${media.tablet} {
    width: 72px;
    height: 72px;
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
    font-size: 15px;
  }
  small {
    display: block;
    font-size: 11.5px;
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
  background: ${colors.tealBg};
  color: ${colors.teal};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Panel = styled.section`
  ${card}
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
`;

export const PanelHead = styled.div`
  h2 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }
  span {
    font-size: 12.5px;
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
    color: ${({ $accent }) => ($accent ? colors.teal : colors.text)};
    font-weight: ${({ $accent }) => ($accent ? 600 : 400)};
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
    font-size: 24px;
    font-weight: 700;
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
    font-size: 20px;
    font-weight: 700;
    white-space: nowrap;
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
  min-height: 100dvh;
  box-sizing: border-box;
  max-width: 440px;
  margin: 0 auto;
  padding: 60px 20px calc(28px + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  text-align: center;

  ${media.tablet} {
    padding-top: 40px;
  }
`;

export const DoneIcon = styled.span`
  width: 84px;
  height: 84px;
  margin-top: 20px;
  border-radius: 50%;
  background: ${colors.tealBg};
  color: ${colors.teal};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DoneTitle = styled.div`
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

export const DoneSpacer = styled.div`
  flex: 1;
  min-height: 12px;
`;

export const DoneActions = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
