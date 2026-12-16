import styled from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Nueva importación: piezas propias de la página ──
   Campos, botones, tabla y subir archivo salen de los archivos
   compartidos (Form, Buttons, Table y Location.styles).
   Panel de datos a la izquierda + productos a la derecha;
   en móvil todo en una columna con el resumen fijo abajo. */

/* =========================================================
   LAYOUT
   ========================================================= */

export const PageLayout = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 20px;

  ${media.tablet} {
    flex-direction: column;
    gap: 16px;
    /* espacio para el resumen fijo de abajo */
    padding-bottom: calc(170px + env(safe-area-inset-bottom));
  }
`;

export const SidePanel = styled.aside`
  width: 360px;
  flex-shrink: 0;
  align-self: flex-start;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    width: auto;
    align-self: stretch;
    gap: 14px;
    padding: 16px;
  }
`;

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 600;

  ${media.tablet} {
    display: none;
  }
`;

export const MainPanel = styled.section`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};
  overflow: hidden;

  ${media.tablet} {
    flex: none;
    overflow: visible;
  }
`;

export const PanelHeader = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid ${colors.divider};
  font-size: 15px;
  font-weight: 600;

  > span:last-child {
    font-size: 13px;
    font-weight: 500;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    padding: 14px 16px 10px;
    font-size: 14px;
  }
`;

/* Estado vacío / archivo listo dentro del panel */
export const PanelEmpty = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 48px 32px;
  text-align: center;

  > strong {
    font-size: 16px;
    font-weight: 600;
  }

  > p {
    max-width: 380px;
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    padding: 32px 20px;
  }
`;

export const PanelEmptyIcon = styled.span`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${({ $tone }) => ($tone === "ready" ? colors.tealBg : colors.background)};
  color: ${({ $tone }) => ($tone === "ready" ? colors.teal : colors.textSecondary)};
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* =========================================================
   PRODUCTOS EN MÓVIL (en desktop se usa la tabla)
   ========================================================= */

export const ProductCards = styled.div`
  display: none;

  ${media.tablet} {
    display: flex;
    flex-direction: column;
    padding: 0 12px 4px;
  }
`;

export const ProductCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 4px;

  & + & {
    border-top: 1px solid ${colors.divider};
  }
`;

export const ProductCardTop = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
`;

export const ProductCardControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

/* =========================================================
   RESUMEN + GUARDAR
   Desktop: tarjeta al pie. Móvil: fija abajo.
   ========================================================= */

export const SummaryBar = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
    border: none;
    border-top: 1px solid ${colors.divider};
    border-radius: 0;
    box-shadow: 0 -8px 24px ${colors.shadow};
  }
`;

export const SummaryText = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  > span {
    font-size: 12px;
    color: ${colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > strong {
    font-size: 18px;
    font-weight: 700;
  }

  ${media.tablet} {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }
`;

export const SummaryActions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;

  > div {
    display: flex;
    gap: 10px;
  }

  ${media.tablet} {
    align-items: stretch;

    > div > * {
      flex: 1;
    }
  }
`;