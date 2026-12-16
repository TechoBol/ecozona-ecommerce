import styled from "styled-components";
import { theme } from "../Theme";

/* ── Reutiliza el mismo layout de FilterPill.styles (fila flotante tipo pill),
   pero con un chip que acepta un color de acento dinámico por modo,
   en vez del theme.colors.primary fijo que usa FilterChip. ── */

export const ModeChip = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 100%;
  box-sizing: border-box;
  margin: 0;
  padding: 0 20px;
  border-radius: 999px;
  border: none;
  background: ${({ $active, $color }) => ($active ? $color : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : theme.colors.textSecondary)};
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? "700" : "500")};
  white-space: nowrap;
  cursor: pointer;
  flex-shrink: 0;
  animation: modeChipIn 0.25s ease both;
  transition: background 0.15s, color 0.15s;

  @keyframes modeChipIn {
    from {
      opacity: 0;
      transform: translateY(4px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  &:active {
    transform: scale(0.96);
  }

  &:hover {
    background: ${({ $active, $color }) => ($active ? $color : theme.colors.surface)};
    color: ${({ $active }) => ($active ? "#fff" : theme.colors.text)};
    opacity: ${({ $active }) => ($active ? 0.92 : 1)};
  }
`;