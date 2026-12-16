import styled, { keyframes } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const expand = keyframes`
  from { opacity: 0; transform: translateY(-6px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const sheetIn = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

/* Fondo: transparente en desktop, oscurecido en móvil */
export const DateRangeOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1090;
  background: transparent;

  ${media.tablet} {
    background: ${colors.overlay};
    animation: ${fadeIn} 0.15s ease;
  }
`;

/* Desktop: calendario flotante bajo el botón. Móvil: hoja inferior */
export const DateRangePopover = styled.div`
  position: fixed;
  z-index: 1100;
  width: 320px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 20px;
  box-shadow: 0 12px 32px ${colors.shadow};
  color: ${colors.text};
  font-family: inherit;
  animation: ${expand} 0.16s ease both;

  ${media.tablet} {
    top: auto !important;
    left: 0 !important;
    right: 0;
    bottom: 0;
    width: auto !important;
    max-height: 90dvh;
    overflow-y: auto;
    gap: 14px;
    padding: 12px 16px calc(24px + env(safe-area-inset-bottom));
    border: none;
    border-radius: 24px 24px 0 0;
    box-shadow: 0 -8px 30px ${colors.shadow};
    animation: ${sheetIn} 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

export const DateRangeHandle = styled.span`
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

/* Resumen del rango elegido: "01/07/26 – 16/11/26" */
export const DateRangeSummary = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 4px;
  font-size: 13px;
  color: ${colors.textSecondary};

  strong {
    font-weight: 600;
    color: ${colors.text};
  }
`;

export const DateRangeFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid ${colors.divider};
`;

export const DateRangeClear = styled.button`
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: ${radius.pill};
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  color: ${colors.textSecondary};
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;

  &:hover:not(:disabled) {
    background: ${colors.errorBg};
    color: ${colors.errorStrong};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${media.tablet} {
    height: 44px;
  }
`;

export const DateRangeDone = styled.button`
  height: 36px;
  padding: 0 18px;
  border: none;
  border-radius: ${radius.pill};
  background: ${colors.sidebarBg};
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: ${colors.onAccent};
  cursor: pointer;

  &:hover {
    background: ${colors.sidebarBgHover};
  }

  ${media.tablet} {
    height: 44px;
    padding: 0 24px;
  }
`;