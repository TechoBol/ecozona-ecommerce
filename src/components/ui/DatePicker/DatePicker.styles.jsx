import styled, { css, keyframes } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const popIn = keyframes`
  from { opacity: 0; transform: translateY(-6px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const sheetIn = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

/* =========================================================
   CAMPO
   ========================================================= */

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  width: 100%;
`;

export const Label = styled.label`
  font-size: 12px;
  color: ${colors.textSecondary};
  padding-left: 4px;
`;

export const Trigger = styled.button`
  width: 100%;
  height: 44px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 1px solid ${({ $open }) => ($open ? colors.text : colors.border)};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 14px;
  color: ${({ $empty }) => ($empty ? colors.textDisabled : colors.text)};
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;
  box-shadow: ${({ $open }) => ($open ? `0 0 0 3px ${colors.background}` : "none")};
  -webkit-tap-highlight-color: transparent;

  > svg:first-child {
    flex-shrink: 0;
    color: ${({ $open }) => ($open ? colors.text : colors.textSecondary)};
  }

  > svg:last-child {
    flex-shrink: 0;
    color: ${colors.textSecondary};
    transition: transform 0.2s;
    transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
  }

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }

  &:disabled {
    background: ${colors.surfaceHover};
    border-color: ${colors.divider};
    color: ${colors.textDisabled};
    cursor: not-allowed;
  }

  ${media.tablet} {
    height: 48px;
    font-size: 16px;
  }
`;

export const TriggerText = styled.span`
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/* =========================================================
   CONTENEDORES
   ========================================================= */

/* Desktop: capa transparente para cerrar al hacer clic fuera */
export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1090;
  background: transparent;
`;

export const Popover = styled.div`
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
  font-family: inherit;
  color: ${colors.text};
  animation: ${popIn} 0.16s ease both;
`;

/* Móvil: hoja inferior con fondo oscurecido */
export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1090;
  background: ${colors.overlay};
  animation: ${fadeIn} 0.15s ease;
`;

export const Sheet = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 12px 16px calc(24px + env(safe-area-inset-bottom));
  background: ${colors.surface};
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -8px 30px ${colors.shadow};
  color: ${colors.text};
  animation: ${sheetIn} 0.22s cubic-bezier(0.22, 1, 0.36, 1);
`;

export const SheetHandle = styled.span`
  align-self: center;
  width: 40px;
  height: 4px;
  border-radius: 4px;
  background: ${colors.border};
`;

export const SheetTitle = styled.span`
  padding: 0 4px;
  font-size: 13px;
  font-weight: 600;
  color: ${colors.textSecondary};
`;

/* =========================================================
   CALENDARIO
   ========================================================= */

export const NavRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const NavButton = styled.button`
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;

  &:hover:not(:disabled) {
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }
  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;

export const TitleButton = styled.button`
  height: 36px;
  padding: 0 12px;
  border: none;
  border-radius: ${radius.pill};
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  color: ${colors.text};
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  text-transform: capitalize;

  &:hover {
    background: ${colors.background};
  }

  svg {
    transition: transform 0.2s;
    transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
  }
`;

export const YearLabel = styled.span`
  font-size: 15px;
  font-weight: 600;
`;

export const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 2px ${({ $range }) => ($range ? "0" : "2px")};
`;

/* Texto de ayuda bajo el calendario (ej. "Elige la fecha final") */
export const CalendarHint = styled.span`
  padding: 0 4px;
  font-size: 12px;
  color: ${colors.textSecondary};
  text-align: center;
`;

export const Weekday = styled.span`
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 500;
  color: ${colors.textDisabled};
`;

export const Day = styled.button`
  aspect-ratio: 1 / 1;
  width: 100%;
  max-width: 46px;
  justify-self: center;
  border: none;
  border-radius: 50%;
  font-family: inherit;
  font-size: 14px;
  background: transparent;
  color: ${({ $outside }) => ($outside ? colors.textDisabled : colors.text)};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.12s, color 0.12s;

  ${({ $today, $selected }) =>
        $today &&
        !$selected &&
        css`
      box-shadow: inset 0 0 0 1.5px ${colors.text};
      font-weight: 600;
    `}

  ${({ $selected }) =>
        $selected &&
        css`
      background: ${colors.primary};
      color: ${colors.onAccent};
      font-weight: 600;
    `}

  /* ── Rango (DateRangeFilter) ──
     $inRange: día entre inicio y fin · $rangeStart / $rangeEnd: extremos */
  ${({ $inRange }) =>
        $inRange &&
        css`
      background: ${colors.primaryBg};
      color: ${colors.errorStrong};
      border-radius: 0;
      max-width: none;
      box-shadow: none;
    `}

  ${({ $rangeStart, $rangeEnd }) =>
        ($rangeStart || $rangeEnd) &&
        !($rangeStart && $rangeEnd) &&
        css`
      box-shadow: ${$rangeStart ? "8px" : "-8px"} 0 0 -2px ${colors.primaryBg};
    `}

  &:hover:not(:disabled) {
    background: ${({ $selected, $inRange }) =>
        $selected ? colors.primaryHover : $inRange ? colors.primaryBg : colors.background};
  }

  &:disabled {
    color: ${colors.border};
    cursor: not-allowed;
    box-shadow: none;
  }
`;

export const MonthsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`;

export const MonthCell = styled.button`
  height: 48px;
  border: none;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
  background: ${({ $selected }) => ($selected ? colors.primary : colors.surfaceHover)};
  color: ${({ $selected }) => ($selected ? colors.onAccent : colors.text)};
  font-weight: ${({ $selected }) => ($selected ? 600 : 400)};
  transition: background 0.12s;

  &:hover:not(:disabled) {
    background: ${({ $selected }) => ($selected ? colors.primaryHover : colors.background)};
  }

  &:disabled {
    background: transparent;
    color: ${colors.border};
    cursor: not-allowed;
  }
`;

/* =========================================================
   PIE
   ========================================================= */

export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid ${colors.divider};
`;

export const FooterButton = styled.button`
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  background: ${({ $filled }) => ($filled ? colors.background : "transparent")};
  color: ${({ $filled }) => ($filled ? colors.text : colors.textSecondary)};
  font-weight: ${({ $filled }) => ($filled ? 600 : 500)};

  &:hover:not(:disabled) {
    background: ${colors.divider};
    color: ${colors.text};
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const SheetActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-top: 4px;
`;

export const SheetButton = styled.button`
  height: 48px;
  border-radius: ${radius.pill};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: ${({ $dark }) => ($dark ? "none" : `1px solid ${colors.border}`)};
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.surface)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;