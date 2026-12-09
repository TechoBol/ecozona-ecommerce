import styled, { css, keyframes } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.97); }
  to { opacity: 1; transform: scale(1); }
`;

/* =========================================================
   LAYOUT
   ========================================================= */

export const Wrapper = styled.div`
  min-height: 100%;
  box-sizing: border-box;
  padding: 28px 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${media.tablet} {
    gap: 12px;
    padding: 16px 16px 110px;
  }
`;

export const PageHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
`;

export const TitleGroup = styled.div`
  flex: 1 1 260px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  ${media.tablet} {
    padding: 0 4px;
  }
`;

/* En móvil se oculta: el nombre de la página ya está en la barra superior */
export const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${colors.text};

  ${media.tablet} {
    display: none;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};

  ${media.tablet} {
    font-size: 13px;
  }
`;

/* Desktop: botones en el encabezado. Móvil: barra flotante abajo */
export const HeaderActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  ${media.tablet} {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: calc(20px + env(safe-area-inset-bottom));
    z-index: 30;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    padding: 6px;
    border-radius: ${radius.pill};
    background: ${colors.surface};
    box-shadow: 0 10px 30px ${colors.shadow};
  }
`;

export const ActionButton = styled.button`
  height: 44px;
  padding: 0 18px;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;

  ${({ $variant }) =>
    $variant === "primary"
      ? css`
          border: none;
          background: ${colors.primary};
          color: ${colors.onAccent};
          &:hover { background: ${colors.primaryHover}; }
        `
      : css`
          border: 1px solid ${colors.border};
          background: ${colors.surface};
          color: ${colors.text};
          &:hover { border-color: ${colors.text}; }
        `}

  &:active {
    transform: scale(0.98);
  }

  ${media.tablet} {
    height: 48px;
    padding: 0 10px;
    font-size: 13px;
  }
`;

/* Texto corto en móvil, largo en desktop */
export const LongLabel = styled.span`
  ${media.tablet} { display: none; }
`;

export const ShortLabel = styled.span`
  display: none;
  ${media.tablet} { display: inline; }
`;

/* =========================================================
   TARJETA DE LA LISTA
   ========================================================= */

export const ListCard = styled.section`
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  overflow: hidden;

  ${media.tablet} {
    background: transparent;
    border: none;
    overflow: visible;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid ${colors.divider};

  ${media.tablet} {
    padding: 0;
    border: none;
    flex-direction: column;
    align-items: stretch;
  }
`;

export const SearchField = styled.label`
  flex: 0 1 420px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  transition: border-color 0.15s;

  > svg {
    flex-shrink: 0;
    color: ${colors.textSecondary};
  }

  &:focus-within {
    border-color: ${colors.text};
  }

  ${media.tablet} {
    flex: none;
    height: 48px;
    border-color: ${colors.divider};
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};

  &::placeholder {
    color: ${colors.textDisabled};
  }

  ${media.tablet} {
    font-size: 16px;
  }
`;

export const Tabs = styled.div`
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar { display: none; }

  ${media.tablet} {
    align-self: flex-start;
    background: ${colors.surface};
    border: 1px solid ${colors.divider};
  }
`;

export const Tab = styled.button`
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;
  background: ${({ $active }) => ($active ? colors.sidebarBg : "transparent")};
  color: ${({ $active }) => ($active ? colors.onAccent : colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  transition: background 0.15s, color 0.15s;

  &:hover {
    color: ${({ $active }) => ($active ? colors.onAccent : colors.text)};
  }

  ${media.tablet} {
    padding: 0 12px;
    font-size: 12px;
  }
`;

/* =========================================================
   TABLA (desktop)
   ========================================================= */

export const TableScroll = styled.div`
  overflow-x: auto;

  ${media.tablet} {
    display: none;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th`
  height: 44px;
  padding: 0 16px;
  background: ${colors.surfaceHover};
  text-align: ${({ $align }) => $align || "left"};
  font-size: 12px;
  font-weight: 600;
  color: ${colors.textSecondary};
  white-space: nowrap;
`;

export const Tr = styled.tr`
  transition: background 0.12s;

  &:hover {
    background: ${colors.surfaceHover};
  }
`;

export const Td = styled.td`
  height: 56px;
  padding: 0 16px;
  border-top: 1px solid ${colors.divider};
  font-size: 13px;
  color: ${colors.text};
  vertical-align: middle;
  text-align: ${({ $align }) => $align || "left"};
  white-space: ${({ $wrap }) => ($wrap ? "normal" : "nowrap")};
`;

export const Code = styled.strong`
  font-weight: 600;
  color: ${colors.text};
`;

export const Muted = styled.span`
  color: ${colors.textDisabled};
`;

export const TypeBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: ${radius.pill};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  background: ${({ $type }) => ($type === "cambio" ? colors.tealBg : colors.background)};
  color: ${({ $type }) => ($type === "cambio" ? colors.teal : colors.text)};
`;

export const UserCell = styled.span`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  font-size: inherit;

  > span:last-child {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const Avatar = styled.span`
  width: ${({ $size = 30 }) => $size}px;
  height: ${({ $size = 30 }) => $size}px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.text};
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BranchPill = styled.span`
  display: inline-flex;
  padding: 4px 10px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
`;

export const Observation = styled.span`
  display: block;
  max-width: 360px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${colors.textSecondary};
`;

export const PdfButton = styled.button`
  height: 34px;
  padding: 0 12px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  color: ${colors.text};
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.15s, color 0.15s, border-color 0.15s;

  &:hover {
    background: ${colors.sidebarBg};
    border-color: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }

  ${media.tablet} {
    height: 40px;
  }
`;

/* =========================================================
   TARJETAS (móvil)
   ========================================================= */

export const MobileList = styled.div`
  display: none;

  ${media.tablet} {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

export const ItemCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
`;

export const ItemTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const ItemHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  > div {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  > span {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

export const ItemObservation = styled.span`
  font-size: 13px;
  line-height: 1.4;
  color: ${colors.textSecondary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const ItemFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${colors.divider};
  font-size: 12px;
`;

/* =========================================================
   VACÍO
   ========================================================= */

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 56px 24px;
  text-align: center;

  strong {
    font-size: 15px;
    font-weight: 600;
    color: ${colors.text};
  }

  span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    background: ${colors.surface};
    border: 1px dashed ${colors.border};
    border-radius: ${radius.lg};
  }
`;

/* =========================================================
   PAGINACIÓN
   ========================================================= */

export const Pagination = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  padding: 12px 16px;
  border-top: 1px solid ${colors.divider};
  font-size: 13px;
  color: ${colors.textSecondary};

  ${media.tablet} {
    justify-content: space-between;
    padding: 4px 4px 0;
    border: none;
  }
`;

export const PageSize = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;

  select {
    height: 34px;
    padding: 0 12px;
    border: 1px solid ${colors.border};
    border-radius: ${radius.pill};
    background: ${colors.surface};
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    color: ${colors.text};
    cursor: pointer;
  }

  ${media.tablet} {
    display: none;
  }
`;

export const PageInfo = styled.span`
  color: ${colors.text};
`;

export const PageNav = styled.div`
  display: flex;
  gap: 6px;

  ${media.tablet} {
    display: contents;
  }
`;

export const PageButton = styled.button`
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:disabled {
    background: ${colors.background};
    color: ${colors.border};
    cursor: not-allowed;
  }

  ${media.tablet} {
    width: 44px;
    height: 44px;

    &:first-child { order: -1; }

    &:disabled {
      background: ${colors.surface};
    }
  }
`;

/* =========================================================
   VISOR DE PDF
   ========================================================= */

export const PdfOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: ${colors.overlay};
  animation: ${fadeIn} 0.15s ease;

  ${media.tablet} {
    padding: 0;
  }
`;

export const PdfDialog = styled.div`
  width: 100%;
  max-width: 900px;
  height: min(90dvh, 1000px);
  display: flex;
  flex-direction: column;
  background: ${colors.surface};
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 50px ${colors.shadowStrong};
  animation: ${scaleIn} 0.18s ease;

  ${media.tablet} {
    height: 100dvh;
    max-width: none;
    border-radius: 0;
  }
`;

export const PdfToolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 12px 12px 20px;
  border-bottom: 1px solid ${colors.divider};
`;

export const PdfTitle = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.2;

  span {
    font-size: 12px;
    color: ${colors.textSecondary};
  }

  strong {
    font-size: 16px;
    font-weight: 600;
    color: ${colors.text};
  }
`;

export const PdfToolButton = styled.button`
  height: 40px;
  padding: ${({ $icon }) => ($icon ? "0" : "0 14px")};
  width: ${({ $icon }) => ($icon ? "40px" : "auto")};
  border: ${({ $icon }) => ($icon ? "none" : `1px solid ${colors.border}`)};
  border-radius: ${radius.pill};
  background: ${({ $icon }) => ($icon ? colors.background : colors.surface)};
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: ${colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background: ${({ $icon }) => ($icon ? colors.divider : colors.background)};
  }

  /* en móvil solo íconos */
  ${media.tablet} {
    > span { display: none; }
    width: 40px;
    padding: 0;
  }
`;

export const PdfBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  background: ${colors.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  .react-pdf__Page {
    box-shadow: 0 2px 10px ${colors.shadow};
    border-radius: ${radius.sm};
    overflow: hidden;
  }
`;

export const PdfMessage = styled.div`
  padding: 40px;
  text-align: center;
  font-size: 14px;
  color: ${({ $error }) => ($error ? colors.errorStrong : colors.textSecondary)};
`;
