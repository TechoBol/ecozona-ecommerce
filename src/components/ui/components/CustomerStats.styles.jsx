import styled from "styled-components";
import { theme } from "../Theme";

export const StatsSection = styled.div`
  margin-top: 8px;
`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;

  ${theme.media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const SummaryCard = styled.div`
  position: relative;

  display: flex;
  align-items: center;
  gap: 12px;

  min-width: 0;

  padding: 15px 16px;

  background: ${theme.colors.background};

  border: 1px solid ${theme.colors.border};
  border-radius: 14px;

  overflow: hidden;

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &::before {
    content: "";

    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;

    width: 4px;

    background: ${({ $variant }) => {
      switch ($variant) {
        case "sales":
          return theme.colors.primary;

        case "revenue":
          return "#5478C8";

        case "ticket":
          return "#9B6BCB";

        case "balance":
          return "#D68A35";

        case "activity":
          return "#4C9A78";

        default:
          return theme.colors.primary;
      }
    }};
  }

  &:hover {
    transform: translateY(-2px);

    box-shadow: 0 6px 18px rgba(13, 38, 17, 0.07);
  }
`;

export const SummaryIcon = styled.div`
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;

  border-radius: 11px;

  background: ${({ $variant }) => {
    switch ($variant) {
      case "sales":
        return theme.colors.successBg;

      case "revenue":
        return "#E8EEF9";

      case "ticket":
        return "#F0E8F8";

      case "balance":
        return "#F8ECD9";

      case "activity":
        return "#E4F1EB";

      default:
        return theme.colors.accentBg;
    }
  }};

  color: ${({ $variant }) => {
    switch ($variant) {
      case "sales":
        return theme.colors.primary;

      case "revenue":
        return "#5478C8";

      case "ticket":
        return "#9B6BCB";

      case "balance":
        return "#C27821";

      case "activity":
        return "#438667";

      default:
        return theme.colors.primary;
    }
  }};
`;

export const SummaryContent = styled.div`
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const SummaryValue = styled.span`
  overflow: hidden;

  font-size: 17px;
  font-weight: 800;

  color: ${theme.colors.text};

  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const SummaryLabel = styled.span`
  font-size: 10px;
  font-weight: 600;

  color: ${theme.colors.textSecondary};

  text-transform: uppercase;
  letter-spacing: 0.025em;
`;

/* Lista de ventas / cotizaciones / anticipos */
export const ListCard = styled.div`
  display: flex;
  flex-direction: column;

  overflow: hidden;

  background: ${theme.colors.background};

  border: 1px solid ${theme.colors.border};
  border-radius: 14px;
`;

export const ListRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 16px;

  min-height: 62px;

  padding: 11px 16px;

  background: ${theme.colors.background};

  border-bottom: 1px solid ${theme.colors.border};

  transition: background-color 0.15s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${theme.colors.surface};
  }

  ${theme.media.tablet} {
    padding: 11px 12px;
  }
`;

export const ListRowMain = styled.div`
  display: flex;
  flex-direction: column;

  gap: 4px;

  min-width: 0;
`;

export const ListRowEnd = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ListRowTitle = styled.span`
  font-size: 13px;
  font-weight: 750;

  color: ${theme.colors.text};

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ListRowSubtitle = styled.span`
  font-size: 11px;

  color: ${theme.colors.textSecondary};

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ListRowValue = styled.span`
  font-size: 13px;
  font-weight: 800;

  color: ${theme.colors.text};

  white-space: nowrap;
`;

export const StatusTag = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 52px;

  padding: 4px 9px;

  border-radius: 999px;

  font-size: 9px;
  font-weight: 800;

  text-transform: uppercase;
  letter-spacing: 0.025em;

  background: ${({ variant }) =>
    variant === "success"
      ? theme.colors.successBg
      : variant === "warning"
      ? "#FFF1D8"
      : "#F0F1F2"};

  color: ${({ variant }) =>
    variant === "success"
      ? theme.colors.primary
      : variant === "warning"
      ? "#B66A16"
      : theme.colors.textSecondary};
`;

/* Gráfica de ventas por mes (barras simples) */
export const ChartWrapper = styled.div`
  display: flex;
  align-items: flex-end;

  gap: 8px;

  height: 190px;

  padding: 20px 16px 10px;

  background: ${theme.colors.background};

  border: 1px solid ${theme.colors.border};
  border-radius: 16px;

  box-sizing: border-box;
`;

export const ChartBarColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  flex: 1;
  height: 100%;
  gap: 4px;
`;

export const ChartBar = styled.div`
  width: 100%;
  max-width: 28px;

  height: ${({ $height }) => $height}%;

  min-height: 3px;

  border-radius: 6px 6px 2px 2px;

  background: linear-gradient(
    180deg,
    ${theme.colors.primary},
    ${theme.colors.secondary}
  );

  transition:
    height 0.3s ease,
    opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
`;

export const ChartBarLabel = styled.span`
  font-size: 9px;
  font-weight: 600;

  color: ${theme.colors.textSecondary};

  white-space: nowrap;
`;

/* Top vendedores */
export const EmployeeRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  background: ${theme.colors.surface};
  border-radius: 10px;
`;

export const ActivityGrid = styled.div`
  display: grid;

  grid-template-columns: minmax(0, 1.7fr) minmax(260px, 0.8fr);

  gap: 14px;

  align-items: stretch;

  ${theme.media.tablet} {
    grid-template-columns: 1fr;
  }
`;

export const LastPurchaseCard = styled.div`
  position: relative;

  display: flex;
  flex-direction: column;

  min-height: 190px;

  padding: 18px;

  background: linear-gradient(
    145deg,
    ${theme.colors.primary},
    ${theme.colors.secondary}
  );

  border-radius: 16px;

  color: ${theme.colors.background};

  overflow: hidden;

  box-shadow: 0 8px 20px rgba(13, 38, 17, 0.12);
`;

export const LastPurchaseHeader = styled.div`
  display: flex;
  align-items: center;

  gap: 10px;
`;

export const LastPurchaseIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 34px;
  height: 34px;

  border-radius: 10px;

  background: rgba(255, 255, 255, 0.16);
`;

export const LastPurchaseTitle = styled.span`
  display: block;

  font-size: 12px;
  font-weight: 800;

  text-transform: uppercase;
`;

export const LastPurchaseDate = styled.span`
  display: block;

  margin-top: 2px;

  font-size: 10px;

  opacity: 0.75;
`;

export const LastPurchaseCode = styled.span`
  margin-top: auto;

  font-size: 14px;
  font-weight: 700;
`;

export const LastPurchaseAmount = styled.span`
  margin-top: 3px;

  font-size: 25px;
  font-weight: 800;
`;

export const LastPurchaseEmpty = styled.span`
  margin-top: auto;

  font-size: 12px;

  opacity: 0.75;
`;