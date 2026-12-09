import { Outlet } from "react-router-dom";
import styled from "styled-components";
import { Suspense, useState } from "react";
import Sidebar from "../menus/SideBar";
import { theme } from "../ui/Theme";
import {
  SIDEBAR_OFFSET,
  SIDEBAR_COLLAPSED_WIDTH,
  SIDEBAR_EXPANDED_WIDTH,
  SIDEBAR_MOBILE_DRAWER_WIDTH,
  MOBILE_TOPBAR_HEIGHT,
} from "../ui/SideBar.styles";

const LayoutContainer = styled.div`
  min-height: 100vh;
  background: ${theme.colors.sidebarBg};
`;

const GAP = 0;

/* Sin z-index a propósito: con z-index, el contenido forma su propia "capa"
   y los modales de las páginas (z-index 1000) quedaban DEBAJO de la barra
   superior móvil (90) y del menú lateral (100), que se podían tocar con un
   modal abierto (p. ej. salir de la página en pleno cobro QR). Sin él, los
   overlays de las páginas compiten directamente con la barra y el menú. */
const Content = styled.main`
  position: relative;
  min-width: 0;
  min-height: 100vh;
  background: ${theme.colors.background};
  border-radius: 24px 0 0 24px;
  overflow: hidden;
  margin-left: var(--content-offset-desktop);
  width: calc(100% - var(--content-offset-desktop));
  transition:
    margin-left 0.22s cubic-bezier(0.16, 1, 0.3, 1),
    width 0.22s cubic-bezier(0.16, 1, 0.3, 1);

  ${theme.media.tablet} {
    margin-left: 0;
    width: 100%;
    border-radius: 0;
    /* lo que ocupa la barra superior fija (+ el notch en iPhone) */
    padding-top: calc(${MOBILE_TOPBAR_HEIGHT}px + env(safe-area-inset-top));
  }
`;

const Layout = () => {
  const [expanded, setExpanded] = useState(true);
  const sidebarWidth = expanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_COLLAPSED_WIDTH;
  const contentOffsetDesktop = SIDEBAR_OFFSET + sidebarWidth + GAP;
  const contentOffsetMobile = expanded ? `${SIDEBAR_MOBILE_DRAWER_WIDTH}vw` : "0px";

  return (
    <LayoutContainer
      style={{
        "--content-offset-desktop": `${contentOffsetDesktop}px`,
        "--content-offset-mobile": contentOffsetMobile,
      }}
    >
      <Sidebar expanded={expanded} setExpanded={setExpanded} />
      <Content $expanded={expanded}>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </Content>
    </LayoutContainer>
  );
};

export default Layout;
