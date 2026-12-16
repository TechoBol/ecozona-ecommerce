import styled, { keyframes } from "styled-components";
import { theme } from "../Theme";

const { colors, radius } = theme;

const pop = keyframes`
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

/* ── Menú de acciones "⋯" ──
   Desktop: menú flotante junto al botón.
   Móvil: hoja desde abajo con botones grandes. */

/* =========================================================
   DESKTOP
   ========================================================= */

export const MenuPopover = styled.div`
  position: fixed;
  z-index: 1040;
  min-width: 220px;
  max-width: 280px;
  padding: 6px;
  box-sizing: border-box;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: 14px;
  box-shadow: 0 12px 30px ${colors.shadowStrong};
  animation: ${pop} 0.12s ease;
`;

export const MenuItem = styled.button`
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  border: none;
  border-radius: 10px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  text-align: left;
  color: ${({ $danger }) => ($danger ? colors.errorStrong : colors.text)};
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;

  > svg {
    flex-shrink: 0;
    color: ${({ $danger }) => ($danger ? colors.errorStrong : colors.textSecondary)};
  }

  &:hover:not(:disabled),
  &:focus-visible {
    outline: none;
    background: ${({ $danger }) => ($danger ? colors.primaryBg : colors.background)};
  }

  &:disabled {
    cursor: not-allowed;
    color: ${colors.textDisabled};

    > svg {
      color: ${colors.textDisabled};
    }
  }
`;

/* Texto + motivo cuando está bloqueada ("Ya se cambió una vez") */
export const MenuItemText = styled.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;

  > small {
    font-size: 11.5px;
    font-weight: 400;
    color: ${colors.textDisabled};
  }
`;

export const MenuDivider = styled.div`
  height: 1px;
  margin: 4px 6px;
  background: ${colors.divider};
`;

/* =========================================================
   MÓVIL
   ========================================================= */

export const SheetOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1040;
  display: flex;
  align-items: flex-end;
  background: ${colors.overlay};
  overscroll-behavior: contain;
  touch-action: none;
  animation: ${fadeIn} 0.15s ease;
`;

export const Sheet = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 16px calc(24px + env(safe-area-inset-bottom));
  background: ${colors.surface};
  border-radius: 24px 24px 0 0;
  touch-action: auto;
  animation: ${slideUp} 0.2s ease;

  > ${MenuItem} {
    min-height: 52px;
    padding: 0 16px;
    border-radius: 14px;
    background: ${colors.surfaceHover};
    font-size: 15px;
    gap: 12px;
  }
`;

export const SheetHandle = styled.span`
  align-self: center;
  width: 40px;
  height: 4px;
  margin-bottom: 8px;
  border-radius: ${radius.pill};
  background: ${colors.border};
`;

export const SheetHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 4px 8px;

  > strong {
    font-size: 16px;
    font-weight: 600;
  }

  > span {
    font-size: 13px;
    color: ${colors.textSecondary};
  }
`;
