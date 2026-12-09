import styled, { css } from "styled-components";
import { theme } from "../Theme";

const statusStyles = {
  PENDING: css`
    background: ${theme.quotationColors.accentBg};
    color: ${theme.quotationColors.primary};
  `,
  CONVERTED: css`
    background: ${theme.colors.successBg};
    color: ${theme.colors.primary};
  `,
  CANCELLED: css`
    background: ${theme.colors.dangerBg};
    color: ${theme.colors.error};
  `,
  EXPIRED: css`
    background: #e9e9e9;
    color: #6b6b6b;
  `,
};

const statusLabels = {
  PENDING: "Pendiente",
  CONVERTED: "Convertida",
  EXPIRED: "Vencida",
  CANCELLED: "Cancelada",
};

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.4;
  ${({ $status }) => statusStyles[$status] || statusStyles.PENDING}
`;

export const getStatusLabel = (status) => statusLabels[status] || status;