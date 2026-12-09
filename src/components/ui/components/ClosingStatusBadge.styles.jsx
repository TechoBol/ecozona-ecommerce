import styled from "styled-components";
import { theme } from "../Theme";

const { colors, radius } = theme;

/* ── Estado de un cierre de caja: Cuadrado (verde) / Descuadrado (rojo) ──
   Mismo aspecto que StatusBadge: cápsula con punto de color.
   Acepta $balanced (recomendado) o balanced (como antes, para el modal
   de detalle u otros lugares que todavía lo usen). */

const isBalanced = (p) => Boolean(p.$balanced ?? p.balanced);

export const ClosingStatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: ${radius.pill};
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  background: ${(p) => (isBalanced(p) ? colors.tealBg : colors.primaryBg)};
  color: ${(p) => (isBalanced(p) ? colors.teal : colors.errorStrong)};

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: currentColor;
  }
`;

export const getClosingStatusLabel = (balanced) => (balanced ? "Cuadrado" : "Descuadrado");
