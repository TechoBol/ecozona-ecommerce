import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* Tonos para íconos y badges de los paneles */
const tones = {
  primary: { bg: colors.primaryBg, fg: colors.primary },
  teal: { bg: colors.tealBg, fg: colors.teal },
  neutral: { bg: colors.background, fg: colors.text },
  dark: { bg: colors.sidebarBg, fg: colors.onAccent },
};
const tone = (p) => tones[p.$tone] || tones.neutral;

/* Fondo de las tarjetas KPI: $highlight = rojo, $highlight + $dark = negro */
const kpiBg = (p) =>
  p.$dark ? colors.sidebarBg : p.$highlight ? colors.primary : colors.surface;

/* =========================================================
   LAYOUT
   ========================================================= */

export const DashboardWrapper = styled.div`
  background: ${colors.background};
  min-height: 100vh;
  padding: 32px 24px 48px;

  ${media.tablet} {
    /* arriba poco: la barra superior ya da el aire */
    padding: 4px 16px 32px;
  }
`;

export const DashboardContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

/* En móvil se oculta: "Inicio" y la sucursal · fecha van en la barra superior */
export const DashboardHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 8px;

  ${media.tablet} {
    display: none;
  }
`;

export const DashboardTitle = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${colors.text};

  ${media.tablet} {
    font-size: 24px;
  }
`;

export const DashboardSubtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};
`;

/* =========================================================
   KPIs (fila superior: Hoy / Este mes / Vendedor del mes)
   ========================================================= */

export const KpiGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  ${media.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const KpiCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: ${radius.lg};
  background: ${(p) => kpiBg(p)};
  color: ${(p) => (p.$highlight ? colors.onAccent : colors.text)};
  border: 1px solid ${(p) => (p.$highlight ? kpiBg(p) : colors.divider)};

  ${media.tablet} {
    padding: 20px;
    gap: 16px;
  }
`;

export const KpiHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const KpiLabel = styled.span`
  font-size: 14px;
  font-weight: 500;
`;

export const KpiBadge = styled.span`
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: ${radius.pill};
  white-space: nowrap;
  background: ${(p) =>
    p.$dark ? colors.onDarkBadge : p.$highlight ? colors.onAccentBadge : colors.background};
  color: ${(p) => (p.$highlight ? colors.onAccent : colors.textSecondary)};
`;

export const KpiValueBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const KpiCaption = styled.span`
  font-size: 13px;
  color: ${(p) => (p.$highlight ? colors.onAccent : colors.textSecondary)};
`;

export const KpiValue = styled.span`
  font-size: 36px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${(p) => (p.$highlight ? colors.onAccent : colors.text)};
  overflow-wrap: anywhere;

  ${media.tablet} {
    font-size: 30px;
  }
`;

export const KpiFooter = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding-top: 14px;
  font-size: 14px;
  border-top: 1px solid ${(p) => (p.$highlight ? colors.onAccentDivider : colors.divider)};
  color: ${(p) => (p.$highlight ? colors.onAccent : colors.textSecondary)};
`;

export const KpiFooterItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

export const KpiStrong = styled.strong`
  font-weight: 600;
  color: ${(p) => (p.$highlight ? colors.onAccent : colors.text)};
`;

/* ---------- Vendedor del mes ---------- */

export const SellerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
`;

export const SellerAvatar = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  background: ${colors.sidebarBg};
  color: ${colors.onAccent};
`;

export const SellerName = styled.span`
  font-size: 17px;
  font-weight: 600;
  line-height: 1.3;
  color: ${colors.text};
  min-width: 0;
`;

/* ---------- Ranking de vendedores ---------- */

export const RankList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0 4px 0 0;
  display: flex;
  flex-direction: column;
  max-height: 156px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${colors.border};
    border-radius: ${radius.sm};
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

export const RankItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid ${colors.divider};

  &:first-child {
    padding-top: 0;
  }
  &:last-child {
    border-bottom: none;
  }
`;

export const RankPosition = styled.span`
  width: 16px;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: ${(p) => (p.$first ? colors.primary : colors.textDisabled)};
`;

export const RankAvatar = styled.span`
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  background: ${(p) => (p.$first ? colors.sidebarBg : colors.background)};
  color: ${(p) => (p.$first ? colors.onAccent : colors.text)};
`;

export const RankBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const RankName = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/* Barra proporcional al total del primero ($pct de 0 a 100) */
export const RankBar = styled.span`
  display: block;
  height: 4px;
  border-radius: ${radius.pill};
  background: ${colors.background};
  overflow: hidden;

  &::after {
    content: "";
    display: block;
    height: 100%;
    width: ${(p) => p.$pct}%;
    border-radius: inherit;
    background: ${(p) => (p.$first ? colors.primary : colors.sidebarBg)};
  }
`;

export const RankValue = styled.span`
  flex-shrink: 0;
  text-align: right;

  strong {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${colors.text};
    white-space: nowrap;
  }
  small {
    font-size: 12px;
    color: ${colors.textSecondary};
  }
`;

/* =========================================================
   PANELES
   ========================================================= */

export const PanelsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  ${media.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 24px;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border: 1px solid ${colors.divider};

  ${(p) =>
    p.$list &&
    css`
      padding-bottom: 12px;
      gap: 12px;
    `}

  ${media.tablet} {
    padding: 20px;
    ${(p) => p.$list && css`padding-bottom: 8px;`}
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const PanelHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

export const PanelTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.text};
`;

export const PanelSubtitle = styled.span`
  font-size: 13px;
  color: ${colors.textSecondary};
`;

export const PanelIcon = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(p) => tone(p).bg};
  color: ${(p) => tone(p).fg};
`;

export const PanelBadge = styled.span`
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: ${radius.pill};
  white-space: nowrap;

  ${(p) =>
    p.$dark
      ? css`
          background: ${colors.sidebarBg};
          color: ${colors.onAccent};
        `
      : css`
          background: ${tone(p).bg};
          color: ${tone(p).fg};
        `}
`;

/* ---------- Estado vacío ---------- */

export const PanelEmpty = styled.div`
  flex: 1;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
`;

export const EmptyIcon = styled.span`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.background};
  color: ${colors.textDisabled};
`;

export const EmptyTitle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${colors.text};
`;

export const EmptyText = styled.span`
  max-width: 260px;
  font-size: 13px;
  color: ${colors.textSecondary};
`;

/* =========================================================
   GRÁFICAS
   ========================================================= */

export const ChartWrapper = styled.div`
  flex: 1;
  min-height: 200px;
  width: 100%;
`;

/* ---------- Dona (tipo de pago) ---------- */

export const DonutLayout = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 24px 32px;
`;

export const DonutBox = styled.div`
  position: relative;
  width: 168px;
  height: 168px;
  flex-shrink: 0;
`;

export const DonutCenter = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`;

export const DonutCenterValue = styled.span`
  font-size: 22px;
  font-weight: 700;
  color: ${colors.text};
`;

export const DonutCenterLabel = styled.span`
  font-size: 11px;
  color: ${colors.textSecondary};
`;

export const Legend = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 140px;
`;

export const LegendItem = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: ${colors.text};
`;

export const LegendSwatch = styled.span`
  width: 12px;
  height: 12px;
  border-radius: 4px;
  flex-shrink: 0;
  background: ${(p) => p.$color};
`;

export const LegendLabel = styled.span`
  flex: 1;
`;

export const LegendValue = styled.span`
  font-weight: 600;
`;

/* =========================================================
   LISTAS (más vendidos, sin movimiento, clientes)
   ========================================================= */

export const SimpleList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 300px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${colors.border};
    border-radius: ${radius.sm};
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

export const SimpleListItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 4px;
  font-size: 13px;
  color: ${colors.text};
  border-bottom: 1px solid ${colors.divider};

  &:last-child {
    border-bottom: none;
  }
`;

export const SimpleListRank = styled.span`
  width: 22px;
  flex-shrink: 0;
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  color: ${colors.textDisabled};
`;

export const SimpleListDot = styled.span`
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.border};
`;

/* Nombre: hasta 2 líneas, luego "..." (mejor en móvil que cortar en 1 línea) */
export const SimpleListName = styled.span`
  flex: 1;
  min-width: 0;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const SimpleListValue = styled.span`
  font-weight: 600;
  white-space: nowrap;
  color: ${colors.text};
`;

export const SimpleListUnit = styled.span`
  font-weight: 400;
  color: ${colors.textSecondary};
`;

/* =========================================================
   Se mantienen por compatibilidad (pueden usarse en otras vistas)
   ========================================================= */

export const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${(p) => p.$color || colors.primary};
  display: inline-block;
`;

export const StatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: ${colors.text};
  padding: 7px 0;
`;

export const StatusLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;