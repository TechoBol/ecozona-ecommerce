import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* =========================================================
   LAYOUT
   ========================================================= */

export const Wrapper = styled.div`
  height: 100dvh;
  background: ${colors.sidebarBg};
  padding: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const PageCard = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: ${colors.background};
  border: none;
  border-radius: 24px 0 0 24px;
  padding: 28px 24px 0;
  overflow: hidden;

  ${media.tablet} {
    border-radius: 0;
    padding: 14px 16px 0;
  }
`;

/* ---------- Encabezado desktop: título | buscador | acciones ---------- */

export const Header = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 560px) auto;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;

  ${media.tablet} {
    display: none;
  }
`;

export const PageTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const PageTitle = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${colors.text};
`;

export const PageSubtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};
`;

/* ---------- Móvil ---------- */

export const MobileSearchRow = styled.div`
  display: none;

  ${media.tablet} {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
  }
`;

/* Título centrado dentro de la topbar móvil (hereda el color de la topbar) */
export const MobileTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.2;
  color: inherit;
  min-width: 0;

  strong {
    font-size: 16px;
    font-weight: 600;
  }

  span {
    font-size: 11px;
    opacity: 0.75;
    white-space: nowrap;
  }
`;

export const FilterRowWrapper = styled.div`
  display: flex;
  margin-bottom: 16px;
  min-width: 0;

  ${media.tablet} {
    margin-bottom: 12px;
  }
`;

/* =========================================================
   GRILLA DE PRODUCTOS
   ========================================================= */

export const ScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  padding: 2px 2px 120px;
  margin: 0 -2px;
  -webkit-overflow-scrolling: touch;
`;

export const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  /* tablet: 4 por fila */
  @media (min-width: 769px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  /* desktop: 6 por fila (cambia el 6 por 8 si prefieres más) */
  @media (min-width: 1280px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
`;

export const Card = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  overflow: hidden;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;

  /* Borde de selección / error dibujado encima de la foto */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: 2;
    border: 2px solid
      ${({ $error, $selected }) =>
    $error ? colors.error : $selected ? colors.primary : "transparent"};
  }

  ${({ $error }) =>
    $error &&
    css`
      animation: shake 0.25s;
    `}

  ${({ $outOfStock }) =>
    $outOfStock &&
    css`
      opacity: 0.7;
    `}

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 18px ${colors.shadow};
    }
  }

  &:active {
    transform: scale(0.98);
  }

  @keyframes shake {
    0% { transform: translateX(0); }
    25% { transform: translateX(-4px); }
    50% { transform: translateX(4px); }
    75% { transform: translateX(-3px); }
    100% { transform: translateX(0); }
  }
`;

export const ImageBox = styled.div`
  position: relative;
  aspect-ratio: 1 / 1;
  background: ${colors.imagePlaceholder};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.textDisabled};

  @media (min-width: 769px) {
    aspect-ratio: 4 / 3;
  }

  img,
  svg {
    opacity: ${({ $out }) => ($out ? 0.45 : 1)};
  }
`;

export const ProductImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: none;
`;

export const SelectedCheck = styled.span`
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: ${colors.primary};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px ${colors.shadow};

  svg {
    opacity: 1 !important;
  }
`;

export const OutOfStockTag = styled.span`
  position: absolute;
  bottom: 8px;
  left: 8px;
  z-index: 1;
  padding: 3px 9px;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  font-size: 11px;
  font-weight: 600;
`;

export const DetailButton = styled.button`
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 3;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  span {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: ${colors.onImageButton};
    color: ${colors.text};
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 4px ${colors.shadow};
    transition: background 0.15s, color 0.15s;
  }

  svg {
    opacity: 1 !important;
  }

  &:hover span {
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }

  &:active span {
    transform: scale(0.9);
  }
`;

export const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px 12px;

  @media (min-width: 769px) {
    padding: 12px 14px 14px;
  }
`;

export const ProductName = styled.p`
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
  color: ${colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  white-space: normal;

  @media (min-width: 769px) {
    font-size: 12.5px;
  }
`;

export const ProductCode = styled.p`
  margin: 0;
  font-size: 11.5px;
  color: ${colors.textSecondary};
`;

export const ProductFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 6px;
`;

export const Price = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: ${colors.text};
  white-space: nowrap;

  @media (min-width: 769px) {
    font-size: 16px;
  }
`;

export const Stock = styled.span`
  padding: 3px 9px;
  border-radius: ${radius.pill};
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  background: ${({ $out }) => ($out ? colors.errorBg : colors.background)};
  color: ${({ $out }) => ($out ? colors.errorStrong : colors.text)};

  @media (min-width: 769px) {
    font-size: 12px;
    padding: 4px 10px;
  }
`;

/* =========================================================
   BARRA INFERIOR (escáner + carrito)
   ========================================================= */

export const BottomActions = styled.div`
  position: fixed;
  bottom: 20px;
  left: var(--content-offset-desktop, 0px);
  width: calc(100% - var(--content-offset-desktop, 0px));
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 10;
  transition: left 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.32s cubic-bezier(0.22, 1, 0.36, 1);

  ${media.tablet} {
    left: 0;
    width: 100%;
    padding: 0 16px;
    box-sizing: border-box;
  }
`;

export const BottomActionsInner = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 480px;
  padding: 6px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  box-shadow: 0 10px 30px ${colors.shadowStrong};
  pointer-events: auto;
`;

export const ScannerButton = styled.button`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 50%;
  border: none;
  background: ${colors.onDarkBadge};
  color: ${colors.onAccent};
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${colors.sidebarBgHover};
  }
  &:active {
    transform: scale(0.95);
  }
`;

export const SelectionLabel = styled.span`
  flex: 1;
  min-width: 0;
  padding-left: 4px;
  font-size: 13px;
  color: ${colors.onAccent};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.tablet} {
    display: none;
  }
`;

export const AddToCartButton = styled.button`
  flex: 0 0 auto;
  height: 48px;
  padding: 0 8px 0 20px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${colors.primaryHover};
  }
  &:active {
    transform: scale(0.98);
  }

  ${media.tablet} {
    flex: 1;
  }
`;

export const CartCount = styled.span`
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.primary};
  font-size: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* =========================================================
   ESCÁNER
   ========================================================= */

export const ScannerOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.scannerBackdrop};
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

export const ScanConfirmButton = styled.button`
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  height: 52px;
  padding: 0 28px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 4px 20px ${colors.shadowStrong};

  &:active {
    transform: translateX(-50%) scale(0.97);
  }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 40;
`;

/* =========================================================
   MENÚ DE ACCIONES
   ========================================================= */

export const RightActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
`;

export const ActionsWrapper = styled.div`
  position: relative;
`;

/* $bare: versión para la topbar móvil (sin fondo, hereda color) */
export const ActionsTrigger = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  ${({ $bare, $open }) =>
    $bare
      ? css`
          width: 44px;
          height: 44px;
          border: none;
          background: transparent;
          color: inherit;
        `
      : css`
          border: 1px solid ${$open ? colors.sidebarBg : colors.divider};
          background: ${$open ? colors.sidebarBg : colors.surface};
          color: ${$open ? colors.onAccent : colors.text};

          &:hover {
            border-color: ${colors.sidebarBg};
            background: ${colors.sidebarBg};
            color: ${colors.onAccent};
          }
        `}

  &:active {
    transform: scale(0.95);
  }
`;

/* Desktop: panel flotante */
export const ActionsPanel = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  display: flex;
  flex-direction: column;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  box-shadow: 0 12px 32px ${colors.shadow};
  overflow: hidden;
  min-width: 240px;
  padding: 6px;
  box-sizing: border-box;
  z-index: 200;
  transform-origin: top right;
  animation: actionsPanelIn 0.16s ease both;

  @keyframes actionsPanelIn {
    from { opacity: 0; transform: translateY(-6px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

export const ActionsItem = styled.button`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 12px;
  border-radius: 10px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.text};
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background 0.12s, color 0.12s;

  svg {
    color: ${colors.textSecondary};
    flex-shrink: 0;
    transition: color 0.12s;
  }

  &:hover {
    background: ${colors.primaryBg};
    color: ${colors.primary};
  }
  &:hover svg {
    color: ${colors.primary};
  }
`;

/* "Nuevo producto" en negro */
export const ActionsItemPrimary = styled(ActionsItem)`
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  border-radius: ${radius.pill};

  svg {
    color: ${colors.onAccent};
  }

  &:hover {
    background: ${colors.sidebarBgHover};
    color: ${colors.onAccent};
  }
  &:hover svg {
    color: ${colors.onAccent};
  }
`;

export const ActionsDivider = styled.div`
  height: 1px;
  background: ${colors.divider};
  margin: 6px 4px;
`;

/* Móvil: hoja inferior */
export const ActionsSheet = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  padding: 10px 12px calc(24px + env(safe-area-inset-bottom));
  background: ${colors.surface};
  border-radius: 22px 22px 0 0;
  box-shadow: 0 -8px 30px ${colors.shadow};
  animation: sheetIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;

  @keyframes sheetIn {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`;

export const SheetHandle = styled.span`
  align-self: center;
  width: 40px;
  height: 4px;
  border-radius: 4px;
  background: ${colors.border};
  margin-bottom: 12px;
`;

export const SheetTitle = styled.span`
  padding: 0 12px 8px;
  font-size: 13px;
  font-weight: 600;
  color: ${colors.textSecondary};
`;

export const SheetItem = styled.button`
  display: flex;
  align-items: center;
  gap: 14px;
  height: 52px;
  padding: 0 12px;
  border: none;
  border-radius: ${radius.md};
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  color: ${colors.text};
  text-align: left;
  cursor: pointer;

  &:active {
    background: ${colors.background};
  }
`;

export const SheetIcon = styled.span`
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  background: ${colors.background};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SheetPrimary = styled.button`
  margin-top: 10px;
  height: 52px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;

  &:active {
    background: ${colors.sidebarBgHover};
  }
`;

/* =========================================================
   Se mantienen por compatibilidad (pueden usarse en otras vistas)
   ========================================================= */

export const ProfileButton = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: transparent;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

export const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 5px 100px 5px;
`;

export const Dropdown = styled.div`
  position: absolute;
  right: 0;
  margin-top: 10px;
  background: ${colors.surface};
  border-radius: ${radius.md};
  box-shadow: 0 4px 12px ${colors.shadow};
  overflow: hidden;
  min-width: 180px;
  z-index: 50;
`;

export const UserInfo = styled.div`
  padding: 12px;
  border-bottom: 1px solid ${colors.divider};
  background: ${colors.surface};
`;

export const Name = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.text};
`;

export const Role = styled.p`
  font-size: 12px;
  color: ${colors.textSecondary};
`;

export const LogoutButton = styled.button`
  width: 100%;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${colors.surface};
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: ${colors.primary};

  svg {
    color: ${colors.primary};
  }

  &:hover {
    background: ${colors.primaryBg};
  }
`;

export const MenuOption = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: none;
  background: ${({ $active }) => ($active ? colors.background : "transparent")};
  font-size: 13px;
  cursor: pointer;

  &:hover {
    background: ${colors.background};
  }
`;

const iconButton = css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  color: ${colors.text};
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &:active {
    transform: scale(0.95);
  }
  &:hover {
    opacity: 0.9;
  }
`;

export const AddProductButton = styled.button`${iconButton}`;
export const PDFButton = styled.button`${iconButton}`;
export const ShareButton = styled.button`${iconButton}`;

export const ExportButtonWrapper = styled.div`
  position: relative;
`;

export const ExportMenu = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: ${colors.surface};
  border-radius: ${radius.md};
  box-shadow: 0 4px 16px ${colors.shadow};
  overflow: hidden;
  min-width: 160px;
  z-index: 50;
  animation: popIn 0.18s ease both;

  @keyframes popIn {
    from { opacity: 0; transform: translateY(-6px) scale(0.96); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

export const ExportMenuItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  font-size: 13px;
  font-weight: 500;
  color: ${colors.text};
  background: transparent;
  border: none;
  border-top: 1px solid ${colors.divider};
  cursor: pointer;
  text-align: left;
  transition: background 0.12s;

  &:first-child {
    border-top: none;
  }

  &:hover {
    background: ${colors.surfaceHover};
  }

  svg {
    color: ${colors.textSecondary};
    flex-shrink: 0;
  }
`;

/* Precio + mayorista debajo */
export const PriceGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
`;

/* "Bs 8 desde 5 u." (solo si el producto tiene descuento por cantidad) */
export const WholesalePrice = styled.span`
  font-size: 11px;
  color: ${colors.textSecondary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  strong {
    font-weight: 700;
    color: ${colors.teal};
  }

  @media (min-width: 769px) {
    font-size: 11.5px;
  }
`;