import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Perfil del trabajador ──
   Solo lo propio de esta página. Lo reutilizable sale de:
   Buttons.styles (botones), Table.styles (tabla, PillTag, ValuePill),
   SummaryCards.styles (indicadores) y Location (Wrapper, StatusBadge). */

/* =========================================================
   ENCABEZADO
   ========================================================= */

/* Flecha de volver + "Trabajadores / Nombre" */
export const Crumbs = styled.nav`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: ${colors.textSecondary};

  > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  strong {
    font-weight: 500;
    color: ${colors.text};
  }

  /* en móvil la barra superior ya muestra "volver" y el nombre */
  ${media.tablet} {
    display: none;
  }
`;

/* Tarjeta con avatar, nombre, etiquetas y acciones */
export const Hero = styled.section`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.mobile} {
    flex-direction: column;
    gap: 10px;
    padding: 20px 16px 16px;
    text-align: center;
  }
`;

export const HeroAvatar = styled.span`
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;

  ${media.mobile} {
    width: 64px;
    height: 64px;
    font-size: 22px;
  }
`;

export const HeroInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${media.mobile} {
    align-items: center;
  }
`;

export const HeroName = styled.h1`
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${colors.text};

  ${media.mobile} {
    justify-content: center;
    gap: 8px;
    font-size: 21px;
  }
`;

export const HeroTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  ${media.mobile} {
    justify-content: center;
    gap: 6px;
  }
`;

/* Enviar · Eliminar · Editar. En móvil, Editar ocupa el resto de la fila */
export const HeroActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  ${media.mobile} {
    width: 100%;
    padding-top: 6px;

    && > :last-child {
      flex: 1 1 auto;
    }
  }
`;

/* =========================================================
   DISTRIBUCIÓN
   ========================================================= */

/* Contenido a la izquierda y "Datos" + "Métodos de pago" a la derecha.
   En móvil todo va en una columna y cada bloque se ordena con $order. */
export const ProfileLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 16px;
  align-items: start;

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

export const ProfileColumn = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${media.tablet} {
    display: contents;
  }
`;

/* Bloque de la página: tarjeta blanca con título */
export const Panel = styled.section`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px;
  background: ${colors.surface};
  border: 1px solid ${colors.divider};
  border-radius: ${radius.lg};

  ${media.tablet} {
    order: ${({ $order = 0 }) => $order};
  }

  ${media.mobile} {
    padding: 16px;
  }

  /* $flush: el contenido (tabla) llega hasta los bordes */
  ${({ $flush }) =>
    $flush &&
    css`
      padding-bottom: 0;
      overflow: hidden;

      ${media.mobile} {
        padding-bottom: 0;
      }
    `}
`;

/* Bloque sin tarjeta (ej. los indicadores), solo para ordenarlo en móvil */
export const PanelSlot = styled.div`
  min-width: 0;

  ${media.tablet} {
    order: ${({ $order = 0 }) => $order};
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
`;

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: ${colors.text};
`;

export const PanelHint = styled.span`
  font-size: 12.5px;
  color: ${colors.textSecondary};
`;

/* "Ver todas >" */
export const PanelLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: ${colors.text};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

/* La tabla o lista que llega hasta los bordes del Panel $flush */
export const PanelBleed = styled.div`
  margin: 0 -20px;
  border-top: 1px solid ${colors.divider};

  ${media.mobile} {
    margin: 0 -16px;
  }
`;

export const PanelEmpty = styled.p`
  margin: 0;
  padding: 28px 0;
  text-align: center;
  font-size: 13px;
  color: ${colors.textSecondary};
`;

/* Mensaje de página completa (cargando / no encontrado) */
export const PageState = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 60px 16px;
  text-align: center;
  color: ${colors.textSecondary};
  font-size: 14px;

  strong {
    font-size: 16px;
    font-weight: 600;
    color: ${colors.text};
  }
`;

/* =========================================================
   VENTAS POR MES (barras)
   ========================================================= */

export const MonthChart = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 6px;

  ${media.mobile} {
    gap: 2px;
  }
`;

export const MonthColumn = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;

/* Zona de la barra (alto fijo) con el monto arriba */
export const MonthTrack = styled.div`
  position: relative;
  width: 100%;
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;

  ${media.mobile} {
    height: 130px;
  }

  > small {
    font-size: 11px;
    font-weight: 600;
    color: ${colors.text};
    white-space: nowrap;
  }
`;

/* $value: 0–100 del máximo · vacío = rayita gris */
export const MonthBar = styled.span`
  width: 60%;
  max-width: 36px;
  height: ${({ $value = 0 }) => ($value > 0 ? `max(6px, ${Math.min(100, $value)}%)` : "4px")};
  border-radius: 6px 6px 3px 3px;
  background: ${({ $value }) => ($value > 0 ? colors.primary : colors.divider)};
  transition: height 0.3s ease;

  ${media.mobile} {
    width: 70%;
  }
`;

export const MonthLabel = styled.span`
  font-size: 12px;
  color: ${({ $current }) => ($current ? colors.text : colors.textDisabled)};
  font-weight: ${({ $current }) => ($current ? 600 : 400)};

  ${media.mobile} {
    font-size: 10.5px;
  }
`;

/* =========================================================
   MÉTODOS DE PAGO
   ========================================================= */

export const MethodList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const MethodItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const MethodRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;

  > span {
    flex: 1;
    min-width: 0;
    font-weight: 500;
  }

  > strong {
    font-weight: 600;
    white-space: nowrap;
  }

  > small {
    width: 40px;
    text-align: right;
    font-size: 12.5px;
    color: ${colors.textSecondary};
  }
`;

export const MethodIcon = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.surfaceHover};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* $value: 0–100 · $color: color del método */
export const MethodTrack = styled.span`
  display: block;
  height: 8px;
  border-radius: ${radius.pill};
  background: ${colors.surfaceHover};
  overflow: hidden;

  &::after {
    content: "";
    display: block;
    width: ${({ $value = 0 }) => Math.max(0, Math.min(100, $value))}%;
    height: 100%;
    border-radius: ${radius.pill};
    background: ${({ $color }) => $color || colors.sidebarBg};
    transition: width 0.3s ease;
  }
`;

/* =========================================================
   DATOS (email, rol, sucursal...)
   ========================================================= */

export const DetailList = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: -6px;
`;

export const DetailRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;

  & + & {
    border-top: 1px solid ${colors.divider};
  }
`;

export const DetailIcon = styled.span`
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.surfaceHover};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DetailText = styled.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  > small {
    font-size: 12px;
    color: ${colors.textSecondary};
  }

  > span {
    font-size: 13.5px;
    font-weight: 500;
    color: ${colors.text};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
