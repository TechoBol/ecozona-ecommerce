import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Matriz BCG ──
   Solo lo propio de esta página. Lo demás sale de los compartidos:
   Location (Wrapper, Header...), Filterpills (Segmented), SummaryCards,
   Table.styles (tabla y filas móviles) y Buttons. */

/* Colores de cada cuadrante (todos del theme) */
export const QUADRANT_TONES = {
  STAR: { fg: colors.warningStrong, bg: colors.warningBg },
  COW: { fg: colors.teal, bg: colors.tealBg },
  QUESTION: { fg: colors.sidebarBg, bg: colors.background },
  DOG: { fg: colors.textDisabled, bg: colors.surfaceHover },
};
const tone = (q) => QUADRANT_TONES[q] || QUADRANT_TONES.DOG;

/* ---------- Filtros ---------- */

export const FilterBar = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 14px 20px;
  padding: 16px 18px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 14px;
  }
`;

/* Grupo con su título chico arriba ("Período", "Medir por"...) */
export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  /* $grow: ocupa el espacio que sobra a lo ancho (ej. la marca) */
  ${({ $grow }) =>
    $grow &&
    css`
      flex: 1 1 220px;
    `}

  > span {
    padding-left: 4px;
    font-size: 12px;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    /* en columna: nada se estira a lo alto (con $grow quedaba un hueco enorme) */
    flex: none;
    width: 100%;

    > * {
      min-width: 0;
      max-width: 100%;
    }

    /* los segmentados ocupan todo el ancho; si no entran, se deslizan */
    [role="radiogroup"] {
      display: flex;
      width: 100%;
      box-sizing: border-box;

      > * {
        flex: 1 0 auto;
      }
    }
  }
`;

export const FilterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  ${media.tablet} {
    flex-direction: column;
    align-items: stretch;
  }
`;

/* ---------- Gráfico ---------- */

export const ChartCard = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px 12px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  /* en móvil no se muestra: se usa la lista por cuadrante */
  ${media.tablet} {
    display: none;
  }
`;

export const ChartHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    color: ${colors.text};
  }

  small {
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }
`;

export const ChartArea = styled.div`
  width: 100%;
  height: 440px;

  .recharts-cartesian-axis-tick-value {
    font-size: 11px;
    fill: ${colors.textSecondary};
  }
`;

export const ChartLegend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
`;

export const LegendDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: ${colors.textSecondary};

  &::before {
    content: "";
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ $q }) => tone($q).fg};
  }
`;

/* Recuadro del tooltip del gráfico */
export const ChartTooltip = styled.div`
  min-width: 200px;
  max-width: 260px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  border-radius: 14px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  box-shadow: 0 10px 30px ${colors.shadow};
  font-size: 12.5px;
  color: ${colors.text};

  > strong {
    font-size: 13.5px;
    font-weight: 600;
    line-height: 1.3;
  }

  > div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: ${colors.textSecondary};

    > b {
      font-weight: 600;
      color: ${colors.text};
    }
  }
`;

/* ---------- Etiquetas ---------- */

/* Etiqueta del cuadrante en la tabla. $q: STAR | COW | QUESTION | DOG */
export const QuadrantTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border-radius: ${radius.pill};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  background: ${({ $q }) => tone($q).bg};
  color: ${({ $q }) => tone($q).fg};

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

/* +12% / −8% / Nuevo */
export const GrowthText = styled.span`
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $value }) =>
    $value === "new" ? colors.teal : $value > 0 ? colors.teal : $value < 0 ? colors.errorStrong : colors.textSecondary};
`;

/* Punto de color para las tarjetas de resumen y las filas móviles */
export const QuadrantDot = styled.span`
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ $q }) => tone($q).fg};
`;

/* Explicación del cuadrante elegido (arriba de la lista/tabla) */
export const QuadrantHint = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  font-size: 13.5px;
  line-height: 1.4;
  color: ${colors.text};
  background: ${({ $q }) => tone($q).bg};

  > strong {
    font-weight: 600;
    color: ${({ $q }) => tone($q).fg};
  }

  > button {
    margin-left: auto;
    flex-shrink: 0;
  }
`;

/* Mensaje cuando no hay datos / cargando */
export const BcgState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 260px;
  padding: 24px;
  text-align: center;
  font-size: 14px;
  color: ${colors.textSecondary};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  > strong {
    font-size: 16px;
    font-weight: 600;
    color: ${colors.text};
  }
`;
