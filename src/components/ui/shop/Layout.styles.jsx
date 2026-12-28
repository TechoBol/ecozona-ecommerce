import styled, { css } from "styled-components";
import { Link, NavLink as RouterNavLink } from "react-router-dom";
import {
  colors,
  radius,
  media,
  fonts,
  container,
  pressable,
  card,
  displayType,
  primaryButton,
  secondaryButton,
} from "./tokens";

/* =========================================================
   PÁGINA
   ========================================================= */

export const Page = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: ${colors.background};
  color: ${colors.text};
  font-family: ${fonts.body};
  font-size: 15px;
  line-height: 1.45;
  /* deja lugar a la barra del carrito en móvil */
  padding-bottom: ${({ $withBar }) => ($withBar ? "88px" : "0")};

  ${media.tablet} {
    font-size: 14.5px;
  }
`;

export const Main = styled.main`
  ${container}
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-top: 8px;
  padding-bottom: 48px;

  ${media.tablet} {
    gap: 22px;
    padding-bottom: 32px;
  }
`;

/* =========================================================
   ENCABEZADO
   ========================================================= */

export const HeaderBar = styled.header`
  background: ${colors.background};
`;

export const HeaderRow = styled.div`
  ${container}
  min-height: 84px;
  display: flex;
  align-items: center;
  gap: 24px;

  ${media.tablet} {
    min-height: 0;
    padding-top: 12px;
    padding-bottom: 10px;
    flex-wrap: wrap;
    gap: 10px 12px;
  }
`;

export const Wordmark = styled(Link)`
  ${pressable}
  ${displayType}
  font-size: 30px;
  line-height: 1;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;

  span {
    color: ${colors.primary};
  }

  ${media.tablet} {
    font-size: 25px;
    margin-right: auto;
  }
`;

export const SearchForm = styled.form`
  flex: 1;
  min-width: 0;
  height: 48px;
  display: flex;
  align-items: stretch;
  border: 1.5px solid ${colors.border};
  border-radius: 12px;
  background: ${colors.surface};
  overflow: hidden;
  transition: border-color 0.15s;

  &:focus-within {
    border-color: ${colors.text};
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    padding: 0 8px 0 20px;
    font-family: ${fonts.body};
    font-size: 15px;
    color: ${colors.text};

    &::placeholder {
      color: ${colors.textDisabled};
    }
    &::-webkit-search-cancel-button,
    &::-webkit-search-decoration {
      -webkit-appearance: none;
      appearance: none;
      display: none;
    }
  }

  ${media.tablet} {
    order: 5;
    flex-basis: 100%;
    height: 46px;

    input {
      font-size: 16px;
    }
  }
`;

export const SearchClear = styled.button`
  ${pressable}
  width: 36px;
  border: none;
  background: none;
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SearchSubmit = styled.button`
  ${pressable}
  width: 56px;
  flex-shrink: 0;
  border: none;
  background: none;
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s, background-color 0.15s;

  &:hover {
    color: ${colors.text};
    background: ${colors.surfaceHover};
  }

  ${media.tablet} {
    width: 52px;
  }
`;

/* "Entregar en / Esteban Arce ▾": la sucursal del pedido */
export const DeliverTo = styled.button`
  ${pressable}
  flex-shrink: 0;
  max-width: 200px;
  padding: 4px 0;
  border: none;
  background: none;
  text-align: left;
  color: ${colors.text};
  display: flex;
  flex-direction: column;
  line-height: 1.25;

  small {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
  strong {
    font-size: 14.5px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  ${media.tablet} {
    order: 6;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    max-width: none;

    small {
      font-size: 12.5px;
    }
    strong {
      font-size: 13px;
    }
  }
`;

export const HeaderIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  ${media.tablet} {
    gap: 2px;
  }
`;

export const iconButton = css`
  ${pressable}
  position: relative;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: none;
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background 0.15s;

  &:hover {
    background: ${colors.surface};
  }

  ${media.tablet} {
    width: 40px;
    height: 40px;
  }
`;

export const IconLink = styled(Link)`
  ${iconButton}
`;

export const IconButton = styled.button`
  ${iconButton}
`;

export const IconBadge = styled.span`
  position: absolute;
  top: 2px;
  right: 0;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: ${radius.pill};
  border: 2px solid ${colors.background};
  background: ${colors.primary};
  color: ${colors.onAccent};
  font-size: 10.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* =========================================================
   NAVEGACIÓN: Categorías · Inicio · Tienda · Ofertas · ...
   ========================================================= */

export const NavRow = styled.nav`
  ${container}
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 10px;

  ${media.tablet} {
    gap: 4px;
    padding-bottom: 6px;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const CategoriesButton = styled.button`
  ${secondaryButton}
  height: 44px;
  padding: 0 16px;
  border: 1px solid ${colors.border};
  &:hover:not(:disabled) {
    background: ${colors.surfaceHover};
    color: ${colors.text};
  }
  flex-shrink: 0;
  margin-right: 12px;

  ${media.tablet} {
    height: 38px;
    padding: 0 14px;
    font-size: 14px;
    margin-right: 4px;
  }
`;

export const NavLink = styled(RouterNavLink)`
  ${pressable}
  position: relative;
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 500;
  color: ${colors.text};
  text-decoration: none;
  white-space: nowrap;

  &::after {
    content: "";
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 2px;
    height: 2px;
    border-radius: 2px;
    background: ${colors.primary};
    transform: scaleX(0);
    transition: transform 0.2s;
  }

  &:hover::after {
    transform: scaleX(0.5);
  }

  &.active {
    color: ${colors.text};
    font-weight: 600;
  }
  &.active::after {
    transform: scaleX(1);
  }

  ${media.tablet} {
    padding: 10px 10px;
    font-size: 14px;
  }
`;

/* Menú de categorías (líneas), agrupadas por marca */
export const CategoryPanel = styled.div`
  ${card}
  position: absolute;
  top: calc(100% - 2px);
  left: 24px;
  z-index: 50;
  width: min(880px, calc(100vw - 48px));
  max-height: min(70vh, 560px);
  overflow-y: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  padding: 20px 24px;
  box-sizing: border-box;
  box-shadow: 0 20px 48px ${colors.shadow};
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 18px 28px;

  ${media.tablet} {
    left: 16px;
    width: calc(100vw - 32px);
    grid-template-columns: 1fr 1fr;
    padding: 16px;
  }
`;

export const CategoryGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  > strong {
    font-size: 12.5px;
    font-weight: 600;
    color: ${colors.textSecondary};
    margin-bottom: 4px;
  }
`;

export const CategoryItem = styled.button`
  ${pressable}
  padding: 6px 0;
  border: none;
  background: none;
  text-align: left;
  color: ${colors.text};
  font-size: 14.5px;
  display: flex;
  justify-content: space-between;
  gap: 8px;

  small {
    color: ${colors.textDisabled};
    font-variant-numeric: tabular-nums;
  }

  &:hover {
    color: ${colors.primary};
  }
`;

/* =========================================================
   MIGAS, TÍTULOS, SECCIONES
   ========================================================= */

export const Crumbs = styled.nav`
  font-size: 13.5px;
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  gap: 8px;

  a {
    color: inherit;
    text-decoration: none;
  }
  a:hover {
    color: ${colors.text};
  }
  span[aria-current] {
    color: ${colors.text};
    font-weight: 500;
  }
`;

export const PageHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const PageTitle = styled.h1`
  ${displayType}
  margin: 0;
  font-size: 42px;
  line-height: 1.05;

  ${media.tablet} {
    font-size: 30px;
  }
`;

export const PageLead = styled.p`
  margin: 6px 0 0;
  font-size: 15px;
  color: ${colors.textSecondary};
`;

export const SectionHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  h2 {
    ${displayType}
    margin: 0;
    font-size: 30px;
    line-height: 1.1;
  }

  ${media.tablet} {
    h2 {
      font-size: 23px;
    }
  }
`;

export const TextLink = styled(Link)`
  ${pressable}
  color: ${colors.text};
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: ${colors.border};
  text-underline-offset: 4px;
  transition: text-decoration-color 0.15s;

  &:hover {
    text-decoration-color: ${colors.text};
  }
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const SortField = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: ${colors.textSecondary};

  select {
    ${pressable}
    height: 44px;
    padding: 0 36px 0 14px;
    border: 1px solid ${colors.border};
    border-radius: 12px;
    background: ${colors.surface}
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231A1A1A' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
      no-repeat right 12px center;
    appearance: none;
    font-size: 14.5px;
    font-weight: 500;
    color: ${colors.text};
  }

  /* en celular el select ya dice qué ordena: el texto se oculta (sigue para lectores) */
  ${media.tablet} {
    span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  }
`;

/* Chips de filtro (Todas · Vajilla · ...) */
export const ChipRow = styled.div`
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 2px;
  &::-webkit-scrollbar {
    display: none;
  }
`;

/* Fila deslizable: flechas a los costados (no encima de los chips) y
   el borde se desvanece donde hay más para ver */
export const ScrollWrap = styled.div`
  min-width: 0;
  display: grid;
  grid-template-columns: ${({ $arrows }) => ($arrows ? "auto minmax(0, 1fr) auto" : "minmax(0, 1fr)")};
  align-items: center;
  gap: 10px;

  ${ChipRow} {
    mask-image: linear-gradient(
      to right,
      transparent 0,
      #000 ${({ $start }) => ($start ? "32px" : "0")},
      #000 calc(100% - ${({ $end }) => ($end ? "32px" : "0px")}),
      transparent 100%
    );
  }

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ScrollArrow = styled.button`
  ${pressable}
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid ${colors.border};
  background: ${colors.surface};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.15s, opacity 0.15s;

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }
  &:disabled {
    opacity: 0.35;
    cursor: default;
  }

  ${media.tablet} {
    display: none;
  }
`;

export const Chip = styled.button`
  ${pressable}
  flex-shrink: 0;
  height: 42px;
  padding: 0 18px;
  border: 1px solid ${({ $active }) => ($active ? colors.text : colors.border)};
  border-radius: ${radius.pill};
  background: ${({ $active }) => ($active ? colors.text : colors.surface)};
  color: ${({ $active }) => ($active ? colors.onAccent : colors.text)};
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition: border-color 0.15s;

  &:hover {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    height: 38px;
    padding: 0 14px;
  }
`;

/* Chip de categoría de la portada (tono suave) */
export const SoftChip = styled(Link)`
  ${pressable}
  flex-shrink: 0;
  height: 46px;
  padding: 0 22px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  color: ${colors.text};
  font-size: 14.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  text-decoration: none;
  transition: border-color 0.15s, color 0.15s;

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;

export const PrimaryButton = styled.button`
  ${primaryButton}
`;
export const PrimaryLink = styled(Link)`
  ${primaryButton}
`;
export const SecondaryButton = styled.button`
  ${secondaryButton}
`;
export const SecondaryLink = styled(Link)`
  ${secondaryButton}
`;

/* "Ver más" / "Ver más ofertas" centrado */
export const MoreButton = styled.button`
  ${secondaryButton}
  align-self: center;
  height: 46px;
  border-width: 1px;
`;

export const EmptyCard = styled.div`
  ${card}
  border-radius: 24px;
  padding: 56px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;

  > span {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: ${colors.imagePlaceholder};
    color: ${colors.textSecondary};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 8px;
  }
  h1,
  h2 {
    ${displayType}
    margin: 0;
    font-size: 32px;
  }
  p {
    margin: 0 0 12px;
    max-width: 460px;
    color: ${colors.textSecondary};
    font-size: 15.5px;
    line-height: 1.6;
  }

  ${media.tablet} {
    padding: 40px 18px;

    > span {
      width: 76px;
      height: 76px;
    }
    h1,
  h2 {
      font-size: 25px;
    }
  }
`;

export const EmptyActions = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;

  > * {
    min-width: 220px;
  }

  ${media.tablet} {
    width: 100%;
    gap: 10px;

    > * {
      flex: 1;
      min-width: 0;
    }
  }
`;

/* =========================================================
   PIE
   ========================================================= */

export const Footer = styled.footer`
  ${container}
  padding-top: 20px;
  padding-bottom: 28px;

  > div {
    border-top: 1px solid ${colors.border};
    padding-top: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    font-size: 14px;
    color: ${colors.textSecondary};
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
  }
  a {
    color: inherit;
  }
  a:hover {
    color: ${colors.text};
  }
`;

/* Redes sociales del pie: íconos redondos que abren cada página */
export const FooterSocial = styled.nav`
  && {
    align-items: center;
    gap: 8px;
  }
  > span {
    margin-right: 4px;
  }
  a {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    border: 1px solid ${colors.border};
    background: ${colors.surface};
    transition: color 0.15s, border-color 0.15s;
  }
  a:hover {
    color: ${colors.text};
    border-color: ${colors.text};
  }
  a:focus-visible {
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }
`;

/* =========================================================
   MÓVIL: barra del carrito abajo
   ========================================================= */

export const CartBar = styled(Link)`
  display: none;

  ${media.tablet} {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: calc(12px + env(safe-area-inset-bottom));
    z-index: 30;
    height: 60px;
    padding: 0 8px 0 18px;
    border-radius: ${radius.pill};
    background: ${colors.text};
    color: ${colors.surface};
    text-decoration: none;
    box-shadow: 0 12px 32px ${colors.shadowStrong};
    display: flex;
    align-items: center;
    gap: 12px;

    span {
      flex: 1;
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    small {
      font-size: 12px;
      opacity: 0.7;
    }
    strong {
      font-size: 16px;
    }
    b {
      height: 44px;
      padding: 0 18px;
      border-radius: ${radius.pill};
      background: ${colors.primary};
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
    }
  }
`;
