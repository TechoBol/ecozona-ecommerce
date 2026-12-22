import styled, { css } from "styled-components";
import { theme } from "./Theme";
import { shopFont } from "./PublicStore.styles";

const { colors, radius, media } = theme;

/* ── Cuenta del cliente del ecommerce: botón del header, ingreso con
   código y "Mis pedidos" ── */

const pressable = css`
  cursor: pointer;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }
`;

const card = css`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 18px;
`;

/* =========================================================
   HEADER: "Ingresar" (sin sesión) / perfil con menú (con sesión)
   ========================================================= */

/* pegado al carrito (el header separa todo con 20px) */
const nextToCart = css`
  margin-right: -8px;

  ${media.tablet} {
    margin-right: 0;
  }
`;

export const AccountButton = styled.button`
  ${pressable}
  ${nextToCart}
  height: 46px;
  flex-shrink: 0;
  padding: 0 16px 0 12px;
  border: 1.5px solid ${colors.divider};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;

  &:hover {
    border-color: ${colors.text};
  }

  /* móvil: solo el ícono, al lado de la sucursal */
  ${media.tablet} {
    width: 40px;
    height: 40px;
    padding: 0;
    justify-content: center;
    border: 1px solid ${colors.divider};

    span {
      display: none;
    }
  }
`;


/* Header de la tienda: solo el ícono de persona (sin sesión) */
export const IconOnlyButton = styled.button`
  ${pressable}
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: none;
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${colors.surface};
  }

  ${media.tablet} {
    width: 40px;
    height: 40px;
  }
`;

export const ProfileWrap = styled.div`
  ${({ $plain }) => !$plain && nextToCart}
  position: relative;
  flex-shrink: 0;
`;

/* Círculo con la inicial, del mismo tamaño que el carrito */
export const AvatarButton = styled.button`
  ${pressable}
  width: 46px;
  height: 46px;
  border: 1.5px solid ${({ $open }) => ($open ? colors.primary : "transparent")};
  border-radius: 50%;
  background: ${colors.primaryBg};
  color: ${colors.primary};
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: ${colors.primary};
  }

  ${media.tablet} {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
`;

export const ProfileMenu = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 40;
  width: 260px;
  padding: 8px;
  box-sizing: border-box;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 18px;
  box-shadow: 0 16px 40px ${colors.shadow};
  font-family: ${shopFont};
`;

export const ProfileHead = styled.div`
  padding: 10px 12px 12px;
  margin-bottom: 6px;
  border-bottom: 1px solid ${colors.divider};

  strong {
    display: block;
    font-size: 15px;
    font-weight: 700;
    color: ${colors.text};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  small {
    display: block;
    font-size: 12.5px;
    color: ${colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const ProfileItem = styled.button`
  ${pressable}
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: none;
  border-radius: 12px;
  background: none;
  color: ${({ $danger }) => ($danger ? colors.errorStrong : colors.text)};
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;

  &:hover {
    background: ${colors.background};
  }
`;

/* =========================================================
   MODAL DE INGRESO
   ========================================================= */

export const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-family: ${shopFont};
`;

export const LoginLead = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: ${colors.textSecondary};

  strong {
    color: ${colors.text};
    font-weight: 600;
    word-break: break-all;
  }
`;

/* Código de 6 dígitos: un solo input (así el autocompletado del celular
   y pegar el código funcionan), con los dígitos espaciados */
export const CodeInput = styled.input`
  width: 100%;
  height: 64px;
  box-sizing: border-box;
  border: 1.5px solid ${({ $invalid }) => ($invalid ? colors.error : colors.border)};
  border-radius: 16px;
  background: ${colors.surface};
  color: ${colors.text};
  font-family: ${shopFont};
  font-size: 30px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.45em;
  text-indent: 0.45em;
  text-align: center;
  outline: none;

  &::placeholder {
    color: ${colors.border};
  }
  &:focus {
    border-color: ${colors.text};
  }
`;

export const LoginLinks = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const TextLink = styled.button`
  ${pressable}
  padding: 4px 0;
  border: none;
  background: none;
  color: ${colors.text};
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:disabled {
    color: ${colors.textDisabled};
    text-decoration: none;
    cursor: default;
  }
`;

export const LoginError = styled.p`
  margin: -4px 0 0;
  font-size: 13px;
  color: ${colors.errorStrong};
`;

/* =========================================================
   CARRITO: aviso de sesión sobre "Tus datos"
   ========================================================= */

export const SessionNote = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  background: ${colors.background};
  font-size: 13px;
  line-height: 1.4;
  color: ${colors.textSecondary};

  svg {
    flex-shrink: 0;
    color: ${colors.text};
  }
  > span {
    flex: 1;
    min-width: 0;
  }
  strong {
    color: ${colors.text};
    font-weight: 600;
    word-break: break-all;
  }
`;

export const SessionAction = styled.button`
  ${pressable}
  flex-shrink: 0;
  height: 34px;
  padding: 0 14px;
  border: 1.5px solid ${colors.text};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 13px;
  font-weight: 600;

  &:hover {
    background: ${colors.text};
    color: ${colors.surface};
  }
`;

/* =========================================================
   MIS PEDIDOS
   ========================================================= */

/* Lista de pedidos: más aire entre tarjetas para que cada una se lea sola */
export const OrderList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${media.tablet} {
    gap: 16px;
  }
`;

export const OrderCard = styled.article`
  ${card}
  box-shadow: 0 2px 10px ${colors.shadow};
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  ${({ $cancelled }) =>
    $cancelled &&
    css`
      background: ${colors.surfaceHover};
    `}

  ${media.tablet} {
    padding: 16px;
  }
`;

export const OrderTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;

  strong {
    display: block;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
`;

const badgeTones = {
  paid: css`
    background: ${colors.successBg};
    color: ${colors.success};
  `,
  cancelled: css`
    background: ${colors.errorBg};
    color: ${colors.errorStrong};
  `,
  progress: css`
    background: ${colors.infoBg};
    color: ${colors.infoStrong};
  `,
  waiting: css`
    background: ${colors.warningBg};
    color: ${colors.stockLowStrong};
  `,
  muted: css`
    background: ${colors.background};
    color: ${colors.textSecondary};
  `,
};

/* Seguimiento del pedido: 4 pasos en línea, con la hora de cada uno */
export const Progress = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));

  li {
    position: relative;
    padding-top: 22px;
    font-size: 12px;
    line-height: 1.3;
    text-align: center;
    color: ${colors.textDisabled};
  }
  /* línea entre puntos */
  li::before {
    content: "";
    position: absolute;
    top: 6px;
    left: -50%;
    width: 100%;
    height: 2px;
    background: ${colors.divider};
  }
  li:first-child::before {
    display: none;
  }
  /* punto */
  li::after {
    content: "";
    position: absolute;
    z-index: 1; /* encima de la línea del paso siguiente */
    top: 0;
    left: 50%;
    width: 14px;
    height: 14px;
    margin-left: -7px;
    box-sizing: border-box;
    border-radius: 50%;
    background: ${colors.surface};
    border: 2px solid ${colors.border};
  }
  li[data-done="true"] {
    color: ${colors.text};
    font-weight: 600;
  }
  li[data-done="true"]::before {
    background: ${colors.success};
  }
  li[data-done="true"]::after {
    background: ${colors.success};
    border-color: ${colors.success};
  }
  li[data-current="true"]::after {
    box-shadow: 0 0 0 4px ${colors.successBg};
  }

  /* cancelado: el avance hasta donde llegó, en gris */
  ${({ $muted }) =>
    $muted &&
    css`
      li[data-done="true"]::before,
      li[data-done="true"]::after {
        background: ${colors.textDisabled};
        border-color: ${colors.textDisabled};
      }
      li[data-current="true"]::after {
        box-shadow: none;
      }
    `}
  small {
    display: block;
    margin-top: 2px;
    font-weight: 400;
    color: ${colors.textSecondary};
  }
`;

/* Mensaje del estado: siempre 2 líneas de alto (se corta con …) para que
   todas las tarjetas midan lo mismo; el texto completo va en el title */
export const OrderMessage = styled.p`
  margin: 0;
  padding: 10px 12px;
  border-radius: 12px;
  font-size: 13.5px;
  line-height: 1.45;
  height: calc(2 * 1.45em); /* -webkit-box no respeta min-height */
  box-sizing: content-box;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  background: ${({ $tone }) =>
    $tone === "error" ? colors.errorBg : $tone === "ok" ? colors.successBg : colors.background};
  color: ${({ $tone }) =>
    $tone === "error" ? colors.errorStrong : $tone === "ok" ? colors.success : colors.textSecondary};
`;

export const OrderBadge = styled.span`
  flex-shrink: 0;
  height: 26px;
  padding: 0 10px;
  border-radius: ${radius.pill};
  font-size: 12.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  ${({ $tone }) => badgeTones[$tone] || badgeTones.paid}
`;

export const OrderWhere = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: ${colors.text};

  svg {
    flex-shrink: 0;
    color: ${colors.textSecondary};
  }
  span {
    min-width: 0;
  }
  small {
    display: block;
    color: ${colors.textSecondary};
    font-size: 12.5px;
  }
`;

export const OrderItems = styled.ul`
  margin: 0;
  padding: 12px 0 0;
  list-style: none;
  border-top: 1px solid ${colors.divider};
  display: flex;
  flex-direction: column;
  gap: 8px;

  li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 14px;
  }
  li > span:first-child {
    min-width: 0;
  }
  li b {
    font-weight: 600;
    color: ${colors.textSecondary};
    margin-right: 6px;
    font-variant-numeric: tabular-nums;
  }
  li > span:last-child {
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
`;

export const OrderFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid ${colors.divider};

  > div {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
  > div strong {
    display: block;
    font-size: 20px;
    font-weight: 700;
    color: ${colors.text};
    font-variant-numeric: tabular-nums;
  }
`;

export const DetailToggle = styled.button`
  ${pressable}
  height: 40px;
  padding: 0 14px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 13.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;

  svg {
    transition: transform 0.2s;
  }
  &[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }
  &:hover {
    border-color: ${colors.text};
  }
`;

/* Se abre animando el alto (grid 0fr → 1fr) */
export const OrderDetail = styled.div`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? "1fr" : "0fr")};
  transition: grid-template-rows 0.25s ease;
  margin-top: ${({ $open }) => ($open ? "0" : "-14px")}; /* sin hueco cuando está cerrado */

  > div {
    min-height: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  > div > button {
    align-self: flex-start;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const ReceiptButton = styled.button`
  ${pressable}
  height: 40px;
  padding: 0 16px;
  border: 1.5px solid ${colors.text};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 13.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${colors.text};
    color: ${colors.surface};
  }
  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
`;

export const MoreButton = styled.button`
  ${pressable}
  align-self: center;
  height: 44px;
  padding: 0 22px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 14px;
  font-weight: 600;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }
  &:disabled {
    opacity: 0.55;
  }
`;

export const OrderSkeleton = styled.div`
  ${card}
  height: 180px;
  background: linear-gradient(90deg, ${colors.surface} 0%, ${colors.surfaceHover} 50%, ${colors.surface} 100%);
`;

/* Panel "Tu cuenta" de Mis pedidos: datos guardados de la última compra */
export const AccountRows = styled.dl`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;

  div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 14px;
  }
  dt {
    color: ${colors.textSecondary};
    flex-shrink: 0;
  }
  dd {
    margin: 0;
    min-width: 0;
    font-weight: 600;
    text-align: right;
    overflow-wrap: anywhere;
  }
`;

export const AccountHint = styled.p`
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: ${colors.textSecondary};
`;

/* "Al continuar aceptas la Política de privacidad" */
export const LegalNote = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  text-align: center;
  color: ${colors.textSecondary};

  a {
    color: inherit;
    font-weight: 600;
  }
  a:hover {
    color: ${colors.text};
  }
`;

/* Fila al final del detalle: recibo + ayuda por WhatsApp con el código */
export const DetailActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
`;

export const HelpLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  color: ${colors.textSecondary};
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.primary};
  }
`;
