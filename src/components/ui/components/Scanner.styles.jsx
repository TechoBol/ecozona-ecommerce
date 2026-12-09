import styled from "styled-components";
import { theme } from "../Theme";

const { colors, radius } = theme;

/* ── Estilos compartidos de BarcodeReader y MultiBarCodeReader ── */

export const ScannerFrame = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

export const ScannerVideo = styled.div`
  width: 100%;
  height: 100%;
`;

export const ScannerHint = styled.div`
  position: absolute;
  top: calc(24px + env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 16px;
  border-radius: ${radius.pill};
  background: ${colors.scannerControl};
  color: ${colors.onAccent};
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
`;

export const ScannerLine = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 80%;
  height: 2px;
  border-radius: 2px;
  background: ${colors.primary};
  opacity: 0.8;
  transform: translate(-50%, -50%);
  pointer-events: none;
`;

export const ScannerClose = styled.button`
  position: absolute;
  z-index: 2;
  top: calc(16px + env(safe-area-inset-top));
  right: 16px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: ${colors.scannerControl};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:active {
    transform: scale(0.94);
  }
`;

/* Cuando la cámara no se pudo abrir: mensaje + botón para volver */
export const ScannerError = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
  text-align: center;
  color: ${colors.onAccent};

  > svg {
    opacity: 0.8;
  }

  > strong {
    font-size: 17px;
    font-weight: 600;
  }

  > span {
    max-width: 320px;
    font-size: 14px;
    line-height: 1.5;
    opacity: 0.8;
  }

  > button {
    margin-top: 8px;
    height: 48px;
    padding: 0 28px;
    border: none;
    border-radius: ${radius.pill};
    background: ${colors.onAccent};
    color: ${colors.text};
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
  }
`;

/* Fondo de pantalla completa para el escáner (va en un portal al body) */
export const ScannerScreen = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #000;
`;

/* Bandeja de abajo sobre la cámara: último producto escaneado + "Listo" */
export const ScannerTray = styled.div`
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: calc(16px + env(safe-area-inset-bottom));
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border-radius: 22px;
  background: ${colors.surface};
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);

  @media (min-width: 769px) {
    left: 50%;
    right: auto;
    width: 420px;
    transform: translateX(-50%);
  }
`;

/* Fila del último escaneo. $tone: "ok" (verde) | "error" (rojo) */
export const ScannerFeedback = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;

  > span:first-child {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${({ $tone }) => ($tone === "error" ? colors.primaryBg : $tone === "ok" ? colors.tealBg : colors.background)};
    color: ${({ $tone }) => ($tone === "error" ? colors.errorStrong : $tone === "ok" ? colors.teal : colors.textSecondary)};
  }

  > div {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;

    > strong {
      font-size: 14px;
      font-weight: 600;
      color: ${colors.text};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    > small {
      font-size: 12.5px;
      color: ${({ $tone }) => ($tone === "error" ? colors.errorStrong : colors.textSecondary)};
    }
  }
`;
