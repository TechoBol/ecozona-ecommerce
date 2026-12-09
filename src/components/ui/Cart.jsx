import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

const qrPulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
`;

/* Breakpoint propio para la tarjeta de producto en una sola fila
   (antes de esto la lista comparte ancho con el panel derecho y no entra) */
const wideCard = "@media (min-width: 1280px)";
const desktop = "@media (min-width: 769px)";

/* =========================================================
   LAYOUT
   ========================================================= */

/* Móvil: scrollea la página (así funciona la barra superior y su sombra).
   Desktop: la página mide la pantalla y scrollea por dentro (el resumen queda fijo). */
export const Wrapper = styled.div`
  min-height: 100dvh;
  overflow-x: hidden;
  background: ${colors.background};

  ${desktop} {
    height: 100dvh;
    overflow-y: auto;
    padding: 28px 24px 40px;
    box-sizing: border-box;
    -webkit-overflow-scrolling: touch;
  }
`;

/* Encabezado claro (sin barra negra): título + volver */
/* En móvil no se muestra: "volver" + "Venta" van en la barra superior */
export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  display: none;

  ${desktop} {
    display: flex;
  }
  align-items: center;
  gap: 8px;
  height: 64px;
  padding: 0 12px;
  background: ${colors.background};
  color: ${colors.text};

  ${desktop} {
    position: static;
    height: auto;
    padding: 0;
    gap: 14px;
    margin-bottom: 20px;
  }
`;

export const BackButton = styled.button`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid ${colors.divider};
  background: ${colors.surface};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  &:hover {
    background: ${colors.sidebarBg};
    border-color: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const HeaderText = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.2;
  /* compensa el botón de volver para centrar el título en móvil */
  margin-right: 52px;

  ${desktop} {
    align-items: flex-start;
    gap: 2px;
    margin-right: 0;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: inherit;

  ${desktop} {
    font-size: 28px;
    letter-spacing: -0.02em;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 11px;
  color: ${colors.textSecondary};

  ${desktop} {
    font-size: 14px;
  }
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 16px 120px;

  ${desktop} {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 20px;
    padding: 0;
  }
`;

/* =========================================================
   PRODUCTOS
   ========================================================= */

export const ProductList = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;

  ${desktop} {
    flex: 999 1 560px;
  }
`;

export const ProductCard = styled.div`
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) 40px;
  grid-template-areas:
    "img  text del"
    "loc  loc  loc"
    "qty  qty  qty";
  gap: 12px;
  padding: 12px;
  background: ${colors.surface};
  border: 1px solid ${({ $warn }) => ($warn ? colors.primary : colors.divider)};
  border-radius: ${radius.lg};

  ${desktop} {
    grid-template-columns: 76px minmax(0, 1fr) 40px;
  }

  ${wideCard} {
    grid-template-columns: 76px minmax(0, 1fr) minmax(180px, 230px) auto 40px;
    grid-template-areas: "img text loc qty del";
    align-items: center;
    gap: 16px;
  }
`;

export const ProductImageBox = styled.div`
  grid-area: img;
  width: 60px;
  height: 60px;
  border-radius: ${radius.md};
  overflow: hidden;
  background: ${colors.imagePlaceholder};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;

  ${desktop} {
    width: 76px;
    height: 76px;
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ProductText = styled.div`
  grid-area: text;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  align-self: center;
`;

export const ProductName = styled.span`
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
  color: ${colors.text};

  ${desktop} {
    font-size: 13.5px;
  }
`;

export const ProductPrice = styled.span`
  font-size: 12px;
  color: ${colors.textSecondary};

  ${desktop} {
    font-size: 13px;
  }
`;

export const DeleteButton = styled.button`
  grid-area: del;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s, color 0.15s;

  &:hover,
  &:active {
    background: ${colors.errorBg};
    color: ${colors.errorStrong};
  }
`;

/* ---------- Salida (sucursal) ---------- */

export const LocationGroup = styled.div`
  grid-area: loc;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const FieldLabel = styled.label`
  font-size: 12px;
  color: ${colors.textSecondary};
  padding-left: 4px;
`;

export const SelectWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  svg {
    position: absolute;
    right: 14px;
    pointer-events: none;
    color: ${colors.textSecondary};
  }
`;

export const Select = styled.select`
  width: 100%;
  height: 40px;
  padding: 0 38px 0 14px;
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.primary : colors.border)};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 13px;
  color: ${colors.text};
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    font-size: 16px;
    height: 44px;
  }
`;

export const StockInfo = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding-left: 4px;
  font-size: 12px;
  color: ${({ $warn }) => ($warn ? colors.errorStrong : colors.textSecondary)};
  font-weight: ${({ $warn }) => ($warn ? 600 : 400)};

  strong {
    font-weight: 600;
    color: ${({ $warn }) => ($warn ? colors.errorStrong : colors.text)};
  }

  svg {
    flex-shrink: 0;
    margin-top: 1px;
  }
`;

/* ---------- Cantidad + total de la línea ---------- */

export const QtyRow = styled.div`
  grid-area: qty;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 12px;
  border-top: 1px solid ${colors.divider};

  ${wideCard} {
    padding-top: 0;
    border-top: none;
  }
`;

export const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
`;

export const Button = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.background)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }
  &:active {
    transform: scale(0.92);
  }
`;

export const QuantityText = styled.input`
  width: 40px;
  text-align: center;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.text};
  outline: none;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type="number"] {
    -moz-appearance: textfield;
  }
`;

export const LineTotal = styled.span`
  font-size: 17px;
  font-weight: 700;
  color: ${colors.text};
  white-space: nowrap;

  ${wideCard} {
    min-width: 100px;
    text-align: right;
    font-size: 16px;
  }
`;

/* ---------- Carrito vacío ---------- */

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 50vh;
  padding: 32px 24px;
  text-align: center;
  background: ${colors.surface};
  border: 1px dashed ${colors.border};
  border-radius: ${radius.lg};
`;

export const EmptyIcon = styled.span`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
`;

export const EmptyTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.text};
`;

export const EmptyText = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};
`;

export const EmptyButton = styled.button`
  margin-top: 8px;
  height: 46px;
  padding: 0 22px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`;

/* =========================================================
   PANEL DERECHO (cliente + resumen)
   ========================================================= */

export const Aside = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 12px;

  ${desktop} {
    flex: 1 1 360px;
    max-width: 440px;
    gap: 16px;
    position: sticky;
    top: 0;
  }
`;

export const CustomerSection = styled.div`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  overflow: hidden;
`;

export const ClientToggle = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border: none;
  background: transparent;
  font-family: inherit;
  color: ${colors.text};
  text-align: left;
  cursor: pointer;

  ${desktop} {
    padding: 20px 20px 6px;
    cursor: default;
  }
`;

export const ClientIcon = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 10px;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SectionTitle = styled.h2`
  flex: 1;
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: ${colors.text};

  ${desktop} {
    font-size: 16px;
  }
`;

export const ClientChevron = styled.span`
  display: flex;
  color: ${colors.textSecondary};
  transition: transform 0.2s ease;
  transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});

  ${desktop} {
    display: none;
  }
`;

/* En móvil se pliega; en desktop siempre visible */
export const ClientBody = styled.div`
  display: ${({ $open }) => ($open ? "flex" : "none")};
  flex-direction: column;
  gap: 12px;
  padding: 0 16px 16px;

  ${desktop} {
    display: flex;
    padding: 8px 20px 20px;
  }
`;

export const TwoColumnRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;

  ${desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const Label = styled.label`
  font-size: 12px;
  color: ${colors.textSecondary};
  padding-left: 4px;
`;

const fieldBase = css`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  background: ${colors.surface};
  color: ${colors.text};
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;

  &::placeholder {
    color: ${colors.textDisabled};
  }

  &:focus {
    border-color: ${colors.text};
  }

  /* 16px evita el zoom automático de iOS */
  ${media.tablet} {
    font-size: 16px;
  }
`;

export const Input = styled.input`
  ${fieldBase}
  height: 44px;
  padding: 0 16px;
  border-radius: ${radius.pill};

  ${media.tablet} {
    height: 48px;
  }
`;

export const TextArea = styled.textarea`
  ${fieldBase}
  min-height: 72px;
  padding: 12px 16px;
  border-radius: 18px;
  resize: vertical;
`;

/* Campo con algo pegado adentro (prefijo "+591" o un botón al final) */
export const PhoneField = styled.div`
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 5px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  transition: border-color 0.15s;

  &:focus-within {
    border-color: ${colors.text};
  }

  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    padding: 0 10px;
    background: transparent;
    font-family: inherit;
    font-size: 14px;
    color: ${colors.text};
    outline: none;
  }

  input::placeholder {
    color: ${colors.textDisabled};
  }

  ${media.tablet} {
    height: 48px;

    input {
      font-size: 16px;
    }
  }
`;

/* Mismo campo, para el NIT/CI con la lupa al final */
export const SearchField = PhoneField;

/* Lupa que busca el cliente (solo móvil: en desktop se usa Enter) */
export const FieldSearchButton = styled.button`
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:active:not(:disabled) {
    transform: scale(0.94);
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  ${desktop} {
    display: none;
  }
`;

export const PhonePrefix = styled.span`
  flex-shrink: 0;
  padding: 7px 11px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  font-size: 12px;
  font-weight: 600;
  color: ${colors.text};
`;

/* ---------- Resumen ---------- */

/* Móvil: tarjeta blanca (el total va en la barra inferior).
   Desktop: tarjeta negra con total y botón. */
export const SummaryCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  color: ${colors.text};

  ${desktop} {
    gap: 14px;
    padding: 20px;
    background: ${colors.sidebarBg};
    border-color: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }
`;

export const SummaryTitle = styled.h2`
  display: none;
  margin: 0;
  font-size: 16px;
  font-weight: 600;

  ${desktop} {
    display: block;
  }
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 14px;

  > span:first-child,
  label {
    color: ${colors.textSecondary};
  }

  > span:last-child {
    font-weight: 600;
  }

  ${desktop} {
    > span:first-child,
    > label {
      color: ${colors.onAccent};
    }
    > span:last-child {
      font-weight: 400;
    }
  }
`;

export const DiscountField = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  width: 150px;
  height: 44px;
  padding: 0 16px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  border: 1px solid ${colors.border};

  ${desktop} {
    height: 40px;
    width: 140px;
    border-color: transparent;
    background: ${colors.onDarkBadge};
  }
`;

export const DiscountPrefix = styled.span`
  font-size: 13px;
  color: inherit;
  opacity: 0.8;
`;

export const DiscountInput = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  text-align: right;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  color: inherit;

  ${desktop} {
    font-size: 14px;
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type="number"] {
    -moz-appearance: textfield;
  }
`;

export const SummaryDivider = styled.div`
  display: none;
  height: 1px;
  background: ${colors.onAccentDivider};

  ${desktop} {
    display: block;
  }
`;

export const Total = styled.div`
  display: none;

  ${desktop} {
    display: flex;
    justify-content: space-between;
    align-items: baseline;

    span:first-child {
      font-size: 15px;
      font-weight: 500;
    }
    span:last-child {
      font-size: 30px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
  }
`;

const checkoutBase = css`
  height: 52px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, opacity 0.15s;

  &:hover {
    background: ${colors.primaryHover};
  }
  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
`;

/* Botón dentro de la tarjeta negra (solo desktop) */
export const CheckoutButton = styled.button`
  ${checkoutBase}
  display: none;
  width: 100%;

  ${desktop} {
    display: block;
  }
`;

/* Barra fija inferior (solo móvil) */
export const MobileCheckoutBar = styled.div`
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: calc(20px + env(safe-area-inset-bottom));
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 6px 6px 20px;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  box-shadow: 0 10px 30px ${colors.shadowStrong};

  ${desktop} {
    display: none;
  }
`;

export const MobileTotal = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.15;
  color: ${colors.onAccent};

  span {
    font-size: 11px;
    opacity: 0.75;
  }

  strong {
    font-size: 19px;
    font-weight: 700;
    white-space: nowrap;
  }
`;

export const MobileCheckoutButton = styled.button`
  ${checkoutBase}
  padding: 0 22px;
  font-size: 15px;
  white-space: nowrap;
`;

/* =========================================================
   MODAL: MÉTODO DE PAGO
   z-index por debajo de SweetAlert (1060) para que sus alertas
   de error se vean encima.
   ========================================================= */

export const PayOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: ${colors.overlay};
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  animation: payFade 0.15s ease;

  ${media.tablet} {
    align-items: flex-end;
    padding: 0;
  }

  @keyframes payFade {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

export const PayCard = styled.div`
  position: relative;
  width: 440px;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  border-radius: 24px;
  background: ${colors.surface};
  color: ${colors.text};
  box-shadow: 0 20px 50px ${colors.shadowStrong};
  animation: payIn 0.18s ease;

  ${media.tablet} {
    width: 100%;
    border-radius: 24px 24px 0 0;
    padding: 12px 16px calc(24px + env(safe-area-inset-bottom));
    animation: paySheetIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes payIn {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes paySheetIn {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`;

export const PayHandle = styled.span`
  display: none;

  ${media.tablet} {
    display: block;
    align-self: center;
    width: 40px;
    height: 4px;
    border-radius: 4px;
    background: ${colors.border};
  }
`;

export const PayClose = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: ${colors.divider};
  }

  ${media.tablet} {
    top: 28px;
  }
`;

export const PayHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 48px;
`;

export const PayTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
`;

export const PaySubtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};
`;

export const PayTotal = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 16px 18px;
  border-radius: ${radius.lg};
  background: ${colors.background};

  span {
    font-size: 14px;
    color: ${colors.textSecondary};
  }

  strong {
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }
`;

export const PayOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
`;

export const PayOption = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  border: 1.5px solid ${colors.border};
  border-radius: 18px;
  background: ${colors.surface};
  font-family: inherit;
  color: ${colors.text};
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, transform 0.1s;

  &:hover {
    border-color: ${colors.text};
  }
  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
`;

export const PayOptionIcon = styled.span`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $tone }) => ($tone === "dark" ? colors.sidebarBg : colors.primary)};
  color: ${colors.onAccent};
`;

export const PayOptionText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-size: 16px;
    font-weight: 600;
  }

  span {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

export const PayCancel = styled.button`
  height: 48px;
  border: none;
  border-radius: ${radius.pill};
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  color: ${colors.textSecondary};
  cursor: pointer;

  &:hover {
    background: ${colors.background};
    color: ${colors.text};
  }
`;

/* =========================================================
   MODAL DE QR
   Desktop: modal centrado. Móvil: hoja inferior.
   z-index por debajo de SweetAlert (1060) para que sus avisos
   ("Pago no confirmado", errores) se vean encima.
   ========================================================= */

export const QrModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: ${colors.overlay};
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  animation: qrFadeIn 0.2s ease;

  ${media.tablet} {
    align-items: flex-end;
    padding: 0;
  }

  @keyframes qrFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

export const QrModalCard = styled.div`
  position: relative;
  width: 380px;
  max-width: 100%;
  max-height: 100dvh;
  overflow-y: auto;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border-radius: 24px;
  background: ${colors.surface};
  color: ${colors.text};
  box-shadow: 0 20px 50px ${colors.shadowStrong};
  animation: qrScaleIn 0.2s ease;

  ${media.tablet} {
    width: 100%;
    border-radius: 24px 24px 0 0;
    padding: 12px 16px calc(24px + env(safe-area-inset-bottom));
    animation: qrSheetIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes qrScaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes qrSheetIn {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`;

export const QrHandle = styled.span`
  display: none;

  ${media.tablet} {
    display: block;
    align-self: center;
    width: 40px;
    height: 4px;
    border-radius: 4px;
    background: ${colors.border};
  }
`;

export const QrModalClose = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover { background: ${colors.divider}; }
  &:active { transform: scale(0.92); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }

  ${media.tablet} {
    top: 28px;
  }
`;

export const QrHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 0 44px;
  text-align: center;
`;

export const QrEyebrow = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: ${colors.textSecondary};
`;

export const QrModalTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: ${colors.text};
`;

/* Monto a cobrar */
export const QrModalSubtitle = styled.p`
  margin: 0;
  text-align: center;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${colors.text};
`;

export const QrImageFrame = styled.div`
  align-self: center;
  padding: 14px;
  border-radius: 20px;
  border: 1px solid ${colors.divider};
  background: ${colors.surface};
  box-shadow: 0 4px 16px ${colors.shadow};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const QrImage = styled.img`
  width: 232px;
  height: 232px;
  object-fit: contain;
  border-radius: 10px;

  ${media.mobile} {
    width: 220px;
    height: 220px;
  }
`;

/* Mientras se genera el QR */
export const QrSkeleton = styled.div`
  width: 232px;
  height: 232px;
  border-radius: 10px;
  background: ${colors.background};
  color: ${colors.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 13px;
  animation: ${qrPulse} 1.2s ease-in-out infinite;

  ${media.mobile} {
    width: 220px;
    height: 220px;
  }
`;

/* Estado: esperando confirmación / verificando */
export const QrStatus = styled.span`
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  font-size: 12px;
  color: ${colors.text};

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${colors.warning};
    animation: ${qrPulse} 1.2s ease-in-out infinite;
  }
`;

/* Se mantiene por compatibilidad */
export const QrExpiry = styled.span`
  font-size: 12px;
  color: ${colors.textSecondary};
`;

export const QrActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

const qrButtonBase = css`
  height: 48px;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;

  &:active { transform: scale(0.98); }
  &:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
`;

export const QrOutlineButton = styled.button`
  ${qrButtonBase}
  border: 1px solid ${colors.border};
  background: ${colors.surface};
  color: ${colors.text};

  &:hover { border-color: ${colors.text}; }
`;

export const QrDarkButton = styled.button`
  ${qrButtonBase}
  border: none;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};

  &:hover { background: ${colors.sidebarBgHover}; }
`;

/* "Verificar pago" (aparece al minuto) */
export const QrConfirmButton = styled.button`
  ${qrButtonBase}
  width: 100%;
  height: 52px;
  border: none;
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 15px;

  &:hover { background: ${colors.primaryHover}; }
`;

export const QrHint = styled.span`
  margin-top: -8px;
  text-align: center;
  font-size: 12px;
  color: ${colors.textSecondary};
`;

export const QrTextButton = styled.button`
  ${qrButtonBase}
  height: 44px;
  border: none;
  background: transparent;
  color: ${colors.textSecondary};
  font-weight: 500;

  &:hover {
    background: ${colors.background};
    color: ${colors.text};
  }
`;
