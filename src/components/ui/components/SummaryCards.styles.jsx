import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Tarjetas de resumen (Ventas, reportes, caja...) ──
   Tarjeta blanca con un punto del color que le corresponde;
   $dark: la tarjeta destacada (ej. el total), en negro azulado.

   <SummaryGrid $featured>            ← la 1ª tarjeta más ancha;
     <SummaryCard $dark>                 en móvil ocupa toda la fila
       <SummaryLabel $plain>Total vendido</SummaryLabel>
       <SummaryAmount $large>Bs. 124.149,00</SummaryAmount>
       <SummaryMeta>1.831 ventas</SummaryMeta>
     </SummaryCard>
     <SummaryCard $color={colors.teal}>
       <SummaryHead>
         <SummaryLabel>Efectivo</SummaryLabel>
         <strong>56%</strong>
       </SummaryHead>
       <SummaryAmount>Bs. 69.345,00</SummaryAmount>
       <SummaryBar $value={56} />
     </SummaryCard>
   </SummaryGrid>

   Sin $featured: columnas iguales y en móvil carrusel horizontal
   (como antes, para las páginas que ya lo usan). */

export const SummaryGrid = styled.div`
  flex-shrink: 0;
  display: grid;
  /* $featured: la 1ª columna más ancha y el resto en la misma fila
     (auto-fit no se puede combinar con fr, por eso las columnas implícitas) */
  ${({ $featured }) =>
    $featured
      ? css`
          grid-template-columns: minmax(0, 1.3fr);
          grid-auto-flow: column;
          grid-auto-columns: minmax(0, 1fr);
        `
      : css`
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        `}
  gap: 16px;
  /* sin $featured conserva el margen de antes para no mover otras páginas */
  margin-bottom: ${({ $featured }) => ($featured ? 0 : "16px")};

  ${media.tablet} {
    ${({ $featured }) =>
    $featured
      ? css`
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-flow: row;
            gap: 10px;

            > :first-child {
              grid-column: 1 / -1;
            }
          `
      : css`
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 10px;
            margin: 0 -16px;
            padding: 0 16px 4px;
            scrollbar-width: none;

            &::-webkit-scrollbar {
              display: none;
            }

            > * {
              flex: 0 0 auto;
              width: 46vw;
              max-width: 220px;
              scroll-snap-align: start;
            }
          `}
  }
`;

export const SummaryCard = styled.div`
  --card-color: ${({ $color }) => $color || colors.primary};

  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 20px;
  border-radius: ${radius.lg};
  background: ${({ $dark }) => ($dark ? colors.sidebarBg : colors.surface)};
  border: 1px solid ${({ $dark }) => ($dark ? colors.sidebarBg : colors.divider)};
  color: ${({ $dark }) => ($dark ? colors.onAccent : colors.text)};

  ${media.tablet} {
    gap: 6px;
    padding: 14px;
  }

  /* Tarjeta que filtra: as="button" $clickable. $selected: la elegida */
  ${({ $clickable }) =>
    $clickable &&
    css`
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: border-color 0.15s, box-shadow 0.15s;

      &:hover {
        border-color: ${colors.text};
      }
    `}

  ${({ $selected }) =>
    $selected &&
    css`
      border-color: ${colors.text};
      box-shadow: inset 0 0 0 1px ${colors.text};
    `}
`;

/* Cantidad grande + unidad chica (ej. "52 productos") */
export const SummaryCount = styled.span`
  font-size: 22px;
  font-weight: 700;

  > small {
    margin-left: 4px;
    font-size: 13px;
    font-weight: 500;
    color: ${colors.textSecondary};
  }

  ${media.tablet} {
    font-size: 17px;
  }
`;

/* Fila de arriba: etiqueta a la izquierda, dato chico a la derecha */
export const SummaryHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  > strong {
    font-size: 13px;
    font-weight: 600;
  }
`;

export const SummaryLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: ${colors.textSecondary};

  /* punto de color (no en la tarjeta oscura) */
  &::before {
    content: "";
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--card-color);
  }

  /* $plain: sin punto, para la tarjeta oscura */
  ${({ $plain }) =>
    $plain &&
    css`
      color: inherit;
      opacity: 0.7;

      &::before {
        display: none;
      }
    `}
`;

export const SummaryAmount = styled.span`
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${({ $large }) =>
    $large &&
    css`
      font-size: 30px;
      letter-spacing: -0.02em;
    `}

  ${media.tablet} {
    font-size: ${({ $large }) => ($large ? "26px" : "17px")};
  }
`;

export const SummaryMeta = styled.span`
  font-size: 12px;
  opacity: 0.6;
`;

/* Barrita de porcentaje con el color de la tarjeta */
export const SummaryBar = styled.div`
  height: 6px;
  border-radius: ${radius.pill};
  background: ${colors.divider};
  overflow: hidden;

  &::after {
    content: "";
    display: block;
    width: ${({ $value = 0 }) => Math.max(0, Math.min(100, $value))}%;
    height: 100%;
    border-radius: ${radius.pill};
    background: var(--card-color);
    transition: width 0.3s ease;
  }
`;

// ── Variantes semánticas: el color vive acá, no en el JSX ──
export const SummaryTotalCard = styled(SummaryCard).attrs({ $color: colors.primary })``;
export const SummaryInfoCard = styled(SummaryCard).attrs({ $color: colors.info })``;
export const SummarySuccessCard = styled(SummaryCard).attrs({ $color: colors.success })``;
export const SummaryDangerCard = styled(SummaryCard).attrs({ $color: colors.error })``;
export const SummaryWarningCard = styled(SummaryCard).attrs({ $color: colors.warning })``;
export const SummaryVioletCard = styled(SummaryCard).attrs({ $color: colors.violet })``;
