import styled from "styled-components";
import { theme } from "../Theme";

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: ${theme.colors.secondary};
  padding: 4px;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:active {
    background-color: ${theme.colors.surface};
  }
`;