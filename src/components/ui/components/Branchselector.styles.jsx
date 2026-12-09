import styled from "styled-components";
import { theme } from "../Theme";

/* ── Selector de sucursal reutilizable: botón pill + panel flotante
   con buscador y lista de sucursales (General / Almacén / Sucursales) ── */

export const TitleWrapper = styled.div`
  position: relative;
  display: inline-flex;
  z-index: 50;
  width: ${({ $variant }) => ($variant === "sidebar" ? "100%" : "auto")};
`;

export const TitleButton = styled.button`
  all: unset;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-sizing: border-box;
  transition: background 0.15s, border-color 0.15s;

  ${({ $variant }) =>
    $variant === "sidebar"
      ? `
        width: 100%;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid ${theme.colors.sidebarBorder};
        background: ${theme.colors.sidebarBgHover};

        &:hover {
          background: rgba(255,255,255,.12);
        }
      `
      : `
        padding: 6px 14px 6px 8px;
        border-radius: 20px;
        border: 1px solid ${theme.colors.border};
        background: ${theme.colors.background};

        &:hover {
          background: ${theme.colors.surface};
        }
      `}
`;

export const TitleChevron = styled.span`
  display: flex;
  align-items: center;
  margin-left: auto;
  transition: transform 0.2s ease;
  transform: rotate(${({ $expanded }) => ($expanded ? "180deg" : "0deg")});
`;

export const TitleIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;

  ${({ $variant }) =>
    $variant === "sidebar"
      ? `
        background: rgba(242,5,5,.18);
        color: ${theme.colors.sidebarActiveAccent};
      `
      : `
        background: ${theme.colors.background};
        color: ${theme.colors.text};
      `}
`;

export const TitleText = styled.span`
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({ $variant }) =>
    $variant === "sidebar" ? theme.colors.sidebarText : theme.colors.text};

  @media (max-width: 400px) {
    font-size: 13px;
  }
`;

export const BranchPanel = styled.div`
  width: max-content;
  max-width: 280px;
  display: flex;
  flex-direction: column;
  max-height: 75vh;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.14);
  overflow: hidden;
  z-index: 200;
  transform-origin: top left;
  animation: ${({ $closing }) => ($closing ? "panelCollapse" : "panelExpand")}
    0.18s cubic-bezier(0.2, 0.8, 0.2, 1) both;

  @keyframes panelExpand {
    from { opacity: 0; transform: scaleY(0.85) translateY(-4px); }
    to { opacity: 1; transform: scaleY(1) translateY(0); }
  }
  @keyframes panelCollapse {
    from { opacity: 1; transform: scaleY(1) translateY(0); }
    to { opacity: 0; transform: scaleY(0.85) translateY(-4px); }
  }
`;

export const ClickCatcher = styled.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: transparent;

  ${theme.media.tablet} {
    background: ${theme.colors.overlay};
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
    animation: clickCatcherIn 0.15s ease;
  }

  @keyframes clickCatcherIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

export const BranchList = styled.div`
  overflow-y: auto;
  max-height: calc(75vh - 55px);

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.18);
    border-radius: 999px;
  }
`;

export const BranchSearch = styled.input`
  width: 100%;
  padding: 12px 14px;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  font-size: 14px;
  outline: none;
  background: ${theme.colors.background};
  box-sizing: border-box;

  &::placeholder {
    color: ${theme.colors.textSecondary};
  }
`;

export const BranchDropdownHeader = styled.div`
  padding: 6px 14px;
  font-size: 10px;
  color: ${theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.07em;
  background: rgba(0, 0, 0, 0.03);
`;

export const BranchDropdownItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-size: 13px;
  color: ${({ $active }) => ($active ? theme.colors.text : theme.colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  background: transparent;
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  cursor: pointer;
  text-align: left;

  &:hover {
    background: rgba(0, 0, 0, 0.03);
    color: ${theme.colors.text};
  }
`;

export const BranchDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $active }) => ($active ? theme.colors.primary : "rgba(0,0,0,0.2)")};
`;
/* =========================================================
   MÓVIL: hoja desde abajo (como la del usuario)
   El cascarón es Overlay $sheet + Dialog $sheet de Modal.styles.
   ========================================================= */

/* Buscador + lista. La lista es lo único que scrollea */
export const BranchSheetBody = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 12px calc(16px + env(safe-area-inset-bottom));
`;

export const BranchSheetSearch = styled.label`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  margin: 0 4px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.pill};
  background: ${theme.colors.surface};
  color: ${theme.colors.textSecondary};

  &:focus-within {
    border-color: ${theme.colors.text};
  }

  > input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: 16px;
    color: ${theme.colors.text};
  }
`;

export const BranchSheetList = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
`;

/* "ALMACENES" / "SUCURSALES" */
export const BranchSheetGroup = styled.p`
  margin: 0;
  padding: 14px 12px 6px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.textSecondary};
`;

/* Fila grande (56px). $active: la sucursal elegida */
export const BranchOption = styled.button`
  all: unset;
  box-sizing: border-box;
  width: 100%;
  min-height: 60px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px;
  border-radius: 16px;
  cursor: pointer;
  color: ${theme.colors.text};
  background: ${({ $active }) => ($active ? theme.colors.surfaceHover : "transparent")};
  -webkit-tap-highlight-color: transparent;
  transition: background 0.12s;

  &:active {
    background: ${theme.colors.surfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: -2px;
  }

  > svg:last-child {
    flex-shrink: 0;
    margin-right: 6px;
    color: ${theme.colors.primary};
  }
`;

/* Ícono en círculo. $active: rojo suave */
export const BranchOptionIcon = styled.span`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $active }) => ($active ? theme.colors.primaryBg : theme.colors.background)};
  color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.text)};
`;

export const BranchOptionText = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  > strong {
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > small {
    font-size: 13px;
    color: ${theme.colors.textSecondary};
  }
`;

export const BranchSheetEmpty = styled.p`
  margin: 0;
  padding: 28px 16px;
  text-align: center;
  font-size: 14px;
  color: ${theme.colors.textSecondary};
`;
