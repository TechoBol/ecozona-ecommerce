import styled from "styled-components";
import { theme } from "../Theme";

/* =========================================================
   CONTENEDORES GENERALES
   ========================================================= */

export const Section = styled.section`
  margin-top: 30px;
`;

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 14px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.textSecondary};
`;

/* =========================================================
   PERFIL / INFORMACIÓN
   ========================================================= */

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
  gap: 18px;
  margin-top: 28px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

export const InfoPanel = styled.div`
  position: relative;
  padding: 22px;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(13, 38, 17, 0.035);
`;

export const InfoPanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
`;

export const InfoPanelTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const InfoPanelSubtitle = styled.span`
  font-size: 11px;
  color: ${theme.colors.textSecondary};
`;

export const ProfileInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const ProfileInfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 13px;
  border-radius: 13px;
  background: ${theme.colors.surface};

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 14px rgba(13, 38, 17, 0.05);
  }
`;

export const ProfileInfoIcon = styled.div`
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 34px;
  height: 34px;

  border-radius: 10px;

  background: ${({ $color }) =>
    $color || theme.colors.accentBg};

  color: ${theme.colors.primary};
`;

export const ProfileInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
`;

export const ProfileInfoValue = styled.span`
  overflow: hidden;
  font-size: 13px;
  font-weight: 700;
  color: ${theme.colors.text};
  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const ProfileInfoLabel = styled.span`
  font-size: 10px;
  font-weight: 600;
  color: ${theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

/* =========================================================
   ACTIVIDAD
   ========================================================= */

export const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ActivityItem = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr);
  gap: 12px;
  padding-bottom: 18px;

  &:last-child {
    padding-bottom: 0;
  }
`;

export const ActivityLine = styled.div`
  position: absolute;
  top: 10px;
  bottom: 0;
  left: 4px;
  width: 1px;
  background: ${theme.colors.border};
  ${ActivityItem}:last-child & {
    display: none;
  }
`;

export const ActivityDot = styled.div`
  position: relative;
  z-index: 1;
  width: 9px;
  height: 9px;
  margin-top: 4px;
  border-radius: 50%;

  background: ${({ $type }) => {
    if ($type === "sale") {
      return theme.colors.primary;
    }

    if ($type === "quote") {
      return "#5478C8";
    }

    if ($type === "advance") {
      return "#D58A2A";
    }
    return theme.colors.primary;
  }};
`;

export const ActivityContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const ActivityTitle = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const ActivityDescription = styled.span`
  font-size: 11px;
  color: ${theme.colors.textSecondary};
`;

export const ActivityTime = styled.span`
  margin-top: 3px;
  font-size: 10px;
  color: ${theme.colors.textSecondary};
`;

/* =========================================================
   MÉTRICAS / KPI
   ========================================================= */

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  position: relative;
  overflow: hidden;
  min-height: 112px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 17px 18px;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 17px;
  box-shadow: 0 4px 15px rgba(13, 38, 17, 0.035);

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(13, 38, 17, 0.07);
  }

  &:nth-child(1) {
    border-top: 3px solid ${theme.colors.primary};
  }

  &:nth-child(2) {
    border-top: 3px solid ${theme.colors.secondary};
  }

  &:nth-child(3) {
    border-top: 3px solid #5478c8;
  }

  &:nth-child(4) {
    border-top: 3px solid #d58a2a;
  }
`;

export const StatValue = styled.span`
  font-size: 21px;
  line-height: 1.1;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const StatLabel = styled.span`
  font-size: 10px;
  font-weight: 700;
  color: ${theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

/* =========================================================
   GRÁFICAS
   ========================================================= */

export const ChartsRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(300px, 0.85fr);
  gap: 18px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.div`
  min-width: 0;
  padding: 20px;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(13, 38, 17, 0.035);
`;

export const ChartCardTitle = styled.h3`
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const ChartCardSubtitle = styled.span`
  display: block;
  margin-top: -11px;
  margin-bottom: 14px;
  font-size: 10px;
  color: ${theme.colors.textSecondary};
`;

/* =========================================================
   TABLAS
   ========================================================= */

export const TableBlock = styled.div`
  overflow: hidden;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(13, 38, 17, 0.035);

  .MuiDataGrid-root {
    border: none;
    font-family: inherit;
    color: ${theme.colors.text};
  }

  .MuiDataGrid-columnHeaders {
    background: ${theme.colors.surface};
    border-bottom: 1px solid ${theme.colors.border};
  }

  .MuiDataGrid-columnHeaderTitle {
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .MuiDataGrid-cell {
    font-size: 12px;
    border-bottom: 1px solid ${theme.colors.border};
  }

  .MuiDataGrid-row:hover {
    background: ${theme.colors.surface};
  }

  .MuiDataGrid-footerContainer {
    border-top: 1px solid ${theme.colors.border};
  }
`;

export const TablesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

export const TablePanel = styled.div`
  min-width: 0;
`;

export const TablePanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const TablePanelTitle = styled.h3`
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const TablePanelAction = styled.button`
  padding: 0;
  border: none;
  background: transparent;
  color: ${theme.colors.primary};
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.7;
  }
`;

/* =========================================================
   EMPTY
   ========================================================= */

export const EmptyState = styled.p`
  margin: 0;
  text-align: center;
  color: ${theme.colors.textSecondary};
  padding: 30px 0;
  font-size: 12px;
`;