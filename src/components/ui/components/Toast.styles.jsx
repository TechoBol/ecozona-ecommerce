import styled, { css, keyframes } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Toasts de Ecozona ──
   Tarjeta blanca chica con el mismo círculo de color que las alertas
   (AlertIcon). Desktop: arriba a la derecha. Móvil: arriba, a lo ancho. */

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ToastRegion = styled.div`
  position: fixed;
  top: calc(16px + env(safe-area-inset-top));
  right: 16px;
  z-index: 1100; /* encima de modales (1000) y alertas (1050) */
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  pointer-events: none;

  ${media.tablet} {
    top: calc(10px + env(safe-area-inset-top));
    left: 12px;
    right: 12px;
    align-items: stretch;
  }
`;

export const ToastCard = styled.button`
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 360px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 10px 14px 10px 10px;
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  background: ${colors.surface};
  box-shadow: 0 10px 30px ${colors.shadowStrong};
  color: ${colors.text};
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
  animation: ${slideIn} 0.18s ease;

  ${media.tablet} {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/* Mismos colores que AlertIcon (Modal.styles) */
const toastTones = {
  danger: css`
    background: ${colors.primaryBg};
    color: ${colors.errorStrong};
  `,
  warning: css`
    background: ${colors.warningBg};
    color: ${colors.warningStrong};
  `,
  success: css`
    background: ${colors.tealBg};
    color: ${colors.teal};
  `,
  neutral: css`
    background: ${colors.background};
    color: ${colors.text};
  `,
};

export const ToastIcon = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ $tone = "neutral" }) => toastTones[$tone] || toastTones.neutral}
`;

export const ToastText = styled.span`
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`;
