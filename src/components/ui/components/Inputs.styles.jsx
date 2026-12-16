import styled from "styled-components";
import { theme } from "../Theme";

export const IconInput = styled.div`
  height: 32px;
  padding: 0 12px;
  border-radius: 18px;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  display: flex;
  align-items: center;
  gap: 6px;
  transition: border-color 0.15s;

  svg {
    flex-shrink: 0;
    color: ${theme.colors.textSecondary};
  }

  &:focus-within {
    border-color: ${theme.colors.primary};
  }

  input {
    all: unset;
    width: 55px;
    font-size: 13px;
    font-weight: 500;
    color: ${theme.colors.text};

    &::placeholder {
      color: ${theme.colors.textSecondary};
    }
  }
`;

export const IconInputLabel = styled.span`
  font-size: 13px;
  color: ${theme.colors.textSecondary};
  white-space: nowrap;
`;