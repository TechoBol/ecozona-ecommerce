import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";
import { AffixInput } from "./components/Form.styles";
import { FilterChip, FilterChipActive } from "./components/Filterpills.styles";

const { colors, palette, radius, media } = theme;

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

/* =========================================================
   ENCABEZADO
   ========================================================= */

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

export const PageTitle = styled.h1`
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  font-stretch: 85%;
  letter-spacing: -0.03em;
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
  /* siempre blanco, también en modo oscuro: las apps de los bancos leen mejor el QR */
  background: ${colors.qrSurface};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${palette.textDisabled};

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

