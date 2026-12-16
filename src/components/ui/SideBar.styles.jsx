import styled, { css } from "styled-components";
import { theme } from "./Theme";

/* ── Constantes compartidas con Layout.jsx (no las dupliques ahí) ── */
export const SIDEBAR_OFFSET = 0; // ya no flota, va pegado al borde
export const SIDEBAR_COLLAPSED_WIDTH = 56;
export const SIDEBAR_EXPANDED_WIDTH = 260;
export const SIDEBAR_MOBILE_DRAWER_WIDTH = 78; // vw, ancho del drawer parcial en mobile
export const MOBILE_TOPBAR_HEIGHT = 60; // px, barra superior en mobile

/* ── Contenedor: pegado al borde izquierdo, sin flotar, oscuro ──
   Desktop: se comporta igual que antes (crece de ancho).
   Mobile: es un drawer que desliza con transform, cubriendo
   parte de la pantalla (estilo X/Twitter), con overlay detrás. ── */
export const SidebarContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100dvh;
  width: ${({ $expanded }) =>
    $expanded ? `${SIDEBAR_EXPANDED_WIDTH}px` : `${SIDEBAR_COLLAPSED_WIDTH}px`};
  display: flex;
  flex-direction: column;
  z-index: 100;
  background: ${theme.colors.sidebarBg};
  border-right: none;
  overflow: hidden;
  transition: width 0.22s ease;

  ${theme.media.tablet} {
    width: ${SIDEBAR_MOBILE_DRAWER_WIDTH}vw;
    max-width: 320px;
    border-radius: 0 24px 24px 0;
    transform: translateX(${({ $expanded }) => ($expanded ? "0" : `-${SIDEBAR_MOBILE_DRAWER_WIDTH}vw`)});
    transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1);
    box-shadow: ${({ $expanded }) => ($expanded ? "8px 0 24px rgba(0, 0, 0, 0.25)" : "none")};
  }
`;

export const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${({ $expanded }) => ($expanded ? "space-between" : "center")};
  padding: ${({ $expanded }) => ($expanded ? "22px 14px 16px 22px" : "22px 0 16px")};
  flex-shrink: 0;

  ${theme.media.tablet} {
    justify-content: space-between;
    padding: 18px 14px 14px 20px;
  }
`;

export const BrandName = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-align: left;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  max-width: ${({ $expanded }) => ($expanded ? "160px" : "0px")};
  transition: opacity 0.15s ease, max-width 0.22s ease;
`;

export const BrandLogo = styled.img`
  height: 26px;
  width: auto;
  object-fit: contain;
`;

export const ToggleButton = styled.button`
  all: unset;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${theme.colors.sidebarTextMuted};
  transition: background 0.15s, color 0.15s, transform 0.2s ease;
  transform: rotate(${({ $expanded }) => ($expanded ? "180deg" : "0deg")});

  &:hover {
    background: ${theme.colors.sidebarBgHover};
    color: #fff;
  }

  ${theme.media.tablet} {
    /* En mobile el botón también indica la acción: apunta a la derecha
       para abrir y rota a la izquierda para indicar que se va a cerrar */
    padding: 0;
  }
`;

/* ── Selector de sucursal (debajo del logo) ──
   En móvil queda fijo y separado de la lista con una línea y una sombra,
   así la lista pasa por debajo sin quedar cortada. */
export const BranchSlot = styled.div`
  flex-shrink: 0;
  padding: 0 12px 8px;

  ${theme.media.tablet} {
    position: relative;
    z-index: 1;
    padding: 0 14px 14px;
    border-bottom: 1px solid ${theme.colors.sidebarBorder};
    box-shadow: 0 10px 18px -12px rgba(0, 0, 0, 0.6);
  }
`;

/* ── Lista de navegación, un solo set de items ── */
export const NavScroll = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  /* al llegar al final, el scroll no "se pasa" a la página de atrás */
  overscroll-behavior: contain;
  padding: 4px 10px;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const SectionLabel = styled.p`
  font-size: 10px;
  font-weight: 700;
  color: ${theme.colors.sidebarTextMuted};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 18px 14px 8px 14px;
  margin: 0;
  white-space: nowrap;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  transition: opacity 0.15s ease;

  ${theme.media.tablet} {
    opacity: 1;
  }
`;

export const NavItem = styled.button`
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: flex-start;
  cursor: pointer;
  margin-bottom: 2px;
  position: relative;
  width: 100%;
  height: 44px;
  padding: ${({ $expanded }) => ($expanded ? "0 14px 0 17px" : "0 7px")};
  color: ${({ $active }) => ($active ? theme.colors.sidebarActiveAccent : theme.colors.sidebarText)};
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  transition: color 0.15s, padding 0.22s ease;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 9px;
    bottom: 9px;
    width: 3px;
    border-radius: 0 3px 3px 0;
    background: ${({ $active }) => ($active ? theme.colors.sidebarActiveAccent : "transparent")};
  }

  &:hover {
    color: #fff;
  }

  ${theme.media.tablet} {
    padding: 0 14px;
    height: 52px;
    gap: 14px;
    border-radius: 14px;
    background: ${({ $active }) => ($active ? theme.colors.sidebarActiveBg : "transparent")};

    /* en móvil la página actual se marca con el fondo, no con la rayita */
    &::before {
      display: none;
    }

    &:active {
      background: ${theme.colors.sidebarBgHover};
    }
  }
`;

/* ── Envoltorio del ícono: solo agrupa/alinea, sin fondo ni chip ── */
export const NavIconWrap = styled.span`
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: inherit;

  svg {
    flex-shrink: 0;
  }
`;

export const NavLabel = styled.span`
  font-size: 13.5px;
  white-space: nowrap;
  overflow: hidden;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  max-width: ${({ $expanded }) => ($expanded ? "170px" : "0px")};
  transition: opacity 0.15s ease, max-width 0.22s ease;

  ${theme.media.tablet} {
    opacity: 1;
    max-width: none;
    font-size: 15.5px;
  }
`;

export const NavBadge = styled.span`
  font-size: 10px;
  font-weight: 700;
  background: rgba(220, 101, 95, 0.18);
  color: #ff8f88;
  border-radius: 99px;
  padding: 2px 7px;
  margin-left: auto;
  white-space: nowrap;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  transition: opacity 0.15s ease;

  ${theme.media.tablet} {
    opacity: 1;
  }
`;

export const RailDot = styled.span`
  position: absolute;
  top: 6px;
  right: 12px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${theme.colors.error};
  border: 2px solid ${theme.colors.sidebarBg};
`;

export const Divider = styled.div`
  height: 1px;
  background: ${theme.colors.sidebarBorder};
  margin: 10px 14px;
  opacity: 0.6;
`;

/* ── Usuario, anclado abajo del sidebar ── */
export const PanelUserWrapper = styled.div`
  position: relative;
  padding: ${({ $expanded }) => ($expanded ? "10px" : "10px 6px")};
  flex-shrink: 0;
  border-top: 1px solid ${theme.colors.sidebarBorder};
  transition: padding 0.22s ease;
`;

export const PanelUser = styled.button`
  all: unset;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: ${({ $expanded }) => ($expanded ? "flex-start" : "center")};
  gap: ${({ $expanded }) => ($expanded ? "10px" : "0px")};
  padding: ${({ $expanded }) => ($expanded ? "8px" : "8px 0")};
  border-radius: 14px;
  cursor: pointer;
  background: ${({ $open }) => ($open ? theme.colors.sidebarBgHover : "transparent")};
  transition: background 0.15s, justify-content 0.22s ease, padding 0.22s ease, gap 0.22s ease;

  &:hover {
    background: ${theme.colors.sidebarBgHover};
  }

  /* móvil: tarjeta grande, fácil de tocar */
  ${theme.media.tablet} {
    gap: 12px;
    padding: 10px 12px;
    border: 1px solid ${theme.colors.sidebarBorder};
    border-radius: 18px;
    background: ${theme.colors.sidebarBgHover};
  }
`;

export const PanelAvatar = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: ${theme.colors.secondary};
  color: #12151c;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 13px;
  flex-shrink: 0;
  position: relative;

  ${theme.media.tablet} {
    width: 44px;
    height: 44px;
    font-size: 15px;
  }
`;

export const PanelUserText = styled.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  max-width: ${({ $expanded }) => ($expanded ? "130px" : "0px")};
  transition: opacity 0.15s ease, max-width 0.22s ease;

  ${theme.media.tablet} {
    opacity: 1;
    max-width: none;
  }
`;

export const PanelName = styled.p`
  font-size: 14px;

  ${theme.media.tablet} {
    font-size: 15px;
  }

  font-weight: 600;
  color: #fff;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PanelRole = styled.p`
  font-size: 12px;
  color: ${theme.colors.sidebarTextMuted};
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PanelUserChevron = styled.span`
  margin-left: auto;
  display: flex;
  flex-shrink: 0;
  color: ${theme.colors.sidebarTextMuted};
  transition: transform 0.18s ease, opacity 0.15s ease, max-width 0.22s ease;
  transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  max-width: ${({ $expanded }) => ($expanded ? "16px" : "0px")};
  overflow: hidden;

  ${theme.media.tablet} {
    opacity: 1;
    max-width: 16px;
  }
`;

export const PanelUserMenu = styled.div`
  position: absolute;
  bottom: calc(100% + 6px);
  left: 10px;
  right: 10px;
  background: ${theme.colors.sidebarBgHover};
  border: 1px solid ${theme.colors.sidebarBorder};
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  padding: 6px;
  animation: sidebarMenuIn 0.15s ease;

  @keyframes sidebarMenuIn {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const PanelLogout = styled.button`
  all: unset;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 500;
  color: #ff8f88;

  &:hover {
    background: rgba(220, 101, 95, 0.14);
  }
`;

export const PanelAction = styled.button`
  all: unset;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 500;
  /* neutro: el rojo queda solo para "Cerrar sesión" */
  color: ${theme.colors.sidebarText};

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

/* Línea entre las opciones y "Cerrar sesión" */
export const PanelMenuDivider = styled.div`
  height: 1px;
  margin: 6px 4px;
  background: ${theme.colors.sidebarBorder};
`;

/* ── Overlay para mobile cuando está expandido ── */
export const MobileOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${theme.colors.overlay};
  backdrop-filter: blur(2px); /* antes 3px, un toque menos agresivo */
  -webkit-backdrop-filter: blur(2px);
  z-index: 99;
  /* tocar/arrastrar sobre el fondo no mueve la página */
  touch-action: none;
  animation: overlayFadeIn 0.2s ease;

  @keyframes overlayFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

/* =========================================================
   BARRA SUPERIOR EN MÓVIL
   [avatar o volver] [nombre de la página] [acciones de la página]
   ========================================================= */

export const MobileTopBar = styled.header`
  display: none;

  ${theme.media.tablet} {
    display: flex;
    align-items: center;
    gap: 12px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: ${MOBILE_TOPBAR_HEIGHT}px;
    padding: 0 16px;
    padding-top: env(safe-area-inset-top);
    background: ${theme.colors.background};
    z-index: 90;
    transition: box-shadow 0.2s ease, background 0.2s ease;

    /* $scrolled: al bajar, sombra suave para separarla del contenido */
    ${({ $scrolled }) =>
    $scrolled &&
    css`
        background: rgba(242, 242, 242, 0.92);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 1px 0 ${theme.colors.border}, 0 8px 18px -12px rgba(0, 0, 0, 0.25);
      `}
  }
`;

/* Avatar que abre el menú */
export const MobileProfileButton = styled.button`
  all: unset;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${theme.colors.secondary};
  color: #12151c;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  position: relative;

  &:active {
    transform: scale(0.95);
  }

  /* el punto de aviso, en la esquina del avatar */
  > span {
    top: 0;
    right: 0;
    width: 10px;
    height: 10px;
    border-color: ${theme.colors.background};
  }
`;

/* Flecha de volver (páginas de detalle) */
export const MobileBackButton = styled.button`
  all: unset;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  box-sizing: border-box;
  border: 1px solid ${theme.colors.border};
  border-radius: 50%;
  background: ${theme.colors.surface};
  color: ${theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:active {
    transform: scale(0.95);
  }
`;

/* Nombre de la página (+ subtítulo chico) */
export const MobileTopBarTitle = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;

  > strong {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: ${theme.colors.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > small {
    font-size: 12px;
    color: ${theme.colors.textSecondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

/* Lugar para acciones cortas de la página (MobileTopBarPortal).
   Va a la derecha. Las páginas viejas que mandaban <div/><Title/><div/>
   siguen funcionando: el título que mandaban se oculta (ya está en la barra). */
export const MobileTopBarSlot = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-shrink: 0;
  min-width: 0;

  &:empty {
    display: none;
  }

  > h1,
  > div:empty {
    display: none;
  }
`;

/* =========================================================
   MENÚ DEL USUARIO EN MÓVIL (hoja desde abajo)
   El cascarón es Overlay $sheet + Dialog $sheet de Modal.styles;
   acá solo va el contenido.
   ========================================================= */

/* Avatar grande + nombre, rol y sucursal */
export const SheetProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 20px 16px;
  border-bottom: 1px solid ${theme.colors.divider};
`;

export const SheetAvatar = styled.span`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${theme.colors.secondary};
  color: #12151c;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  font-weight: 700;
`;

export const SheetProfileText = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

  > strong {
    max-width: 100%;
    font-size: 18px;
    font-weight: 600;
    color: ${theme.colors.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > span {
    font-size: 13px;
    color: ${theme.colors.textSecondary};
  }
`;

/* Grupo de opciones; $separated: con línea arriba (Cerrar sesión) */
export const SheetActions = styled.div`
  display: flex;
  flex-direction: column;
  padding: 6px 12px;

  ${({ $separated }) =>
    $separated &&
    css`
      border-top: 1px solid ${theme.colors.divider};
      padding-bottom: calc(16px + env(safe-area-inset-bottom));
    `}
`;

/* Fila grande (64px) con ícono, título y ayuda. $danger: Cerrar sesión */
export const SheetAction = styled.button`
  all: unset;
  box-sizing: border-box;
  width: 100%;
  min-height: 64px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 8px;
  border-radius: 16px;
  cursor: pointer;
  color: ${({ $danger }) => ($danger ? theme.colors.primary : theme.colors.text)};
  -webkit-tap-highlight-color: transparent;
  transition: background 0.12s;

  &:active {
    background: ${theme.colors.surfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: -2px;
  }

  /* flecha a la derecha (no en Cerrar sesión) */
  > svg:last-child {
    flex-shrink: 0;
    color: ${theme.colors.textDisabled};
  }
`;

const sheetIconTones = {
  neutral: css`
    background: ${theme.colors.surfaceHover};
    color: ${theme.colors.text};
  `,
  teal: css`
    background: ${theme.colors.tealBg};
    color: ${theme.colors.teal};
  `,
  danger: css`
    background: ${theme.colors.primaryBg};
    color: ${theme.colors.primary};
  `,
};

/* $tone: "neutral" | "teal" | "danger" */
export const SheetActionIcon = styled.span`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ $tone = "neutral" }) => sheetIconTones[$tone] || sheetIconTones.neutral}
`;

export const SheetActionText = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  > strong {
    font-size: 16px;
    font-weight: 600;
  }

  > small {
    font-size: 13px;
    color: ${theme.colors.textSecondary};
  }
`;
