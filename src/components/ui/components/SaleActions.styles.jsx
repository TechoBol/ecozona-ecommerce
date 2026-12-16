import styled, { css } from "styled-components";
import { theme } from "../Theme";

export const ActionsWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  gap: 6px;
  flex-wrap: wrap;
`;

export const ManagedElsewhereLabel = styled.span`
  font-size: 12px;
  color: ${theme.colors.textSecondary};
  font-style: italic;
`;

const disabledStyles = css`
  background: #f0f0f0;
  color: #999;
  border: 1px solid #ddd;
  cursor: not-allowed;
  opacity: 0.55;
`;

export const ActionPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  line-height: 1;
  transition: opacity 0.15s;

  ${({ $disabled, $variant }) => {
        if ($disabled) return disabledStyles;

        if ($variant === "payment") {
            return css`
        cursor: pointer;
        background: ${theme.quotationColors.accentBg};
        color: ${theme.quotationColors.text};
        border: 1px solid ${theme.quotationColors.primary};
      `;
        }

        if ($variant === "paymentQr") {
            return css`
        cursor: pointer;
        background: ${theme.colors.successBg};
        color: ${theme.colors.primary};
        border: 1px solid ${theme.colors.success};
      `;
        }

        if ($variant === "date") {
            return css`
        cursor: pointer;
        background: ${theme.advanceColors.accentBg};
        color: ${theme.advanceColors.text};
        border: 1px solid ${theme.advanceColors.primary};
      `;
        }

        // "danger" (anular)
        return css`
      cursor: pointer;
      background: ${theme.colors.dangerBg};
      color: ${theme.colors.error};
      border: 1px solid ${theme.colors.error};
    `;
    }}

  &:hover {
    opacity: ${({ $disabled }) => ($disabled ? 0.55 : 0.7)};
  }
`;