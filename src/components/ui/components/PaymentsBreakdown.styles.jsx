import styled from "styled-components";
import { theme } from "../Theme";

export const BreakdownTrigger = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: default;
  border-bottom: 1px dashed ${theme.colors.border};
`;

export const BreakdownTooltip = styled.div`
  position: fixed;
  background: ${theme.colors.text};
  color: ${theme.colors.background};
  border-radius: 10px;
  padding: 10px 12px;
  min-width: 200px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  z-index: 2000;
  pointer-events: none;
`;

export const BreakdownTitle = styled.div`
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.7;
  margin-bottom: 6px;
`;

export const BreakdownRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 12px;
  padding: 3px 0;

  span:first-child {
    opacity: 0.85;
  }

  span:last-child {
    font-weight: 700;
    white-space: nowrap;
  }
`;

export const OriginBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  cursor: default;
  background: ${({ $color }) => $color}22;
  color: ${({ $color }) => $color};
`;