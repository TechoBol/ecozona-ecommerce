import styled, { css } from "styled-components";
import { theme } from "../Theme";

const statusStyles = {
  ACTIVE: css`
    background: ${theme.colors.accentBg};
    color: ${theme.colors.secondary};
  `,
  EXPIRED: css`
    background: #fff4e5;
    color: #9a5b00;
  `,
  COMPLETED: css`
    background: ${theme.colors.successBg};
    color: ${theme.colors.primary};
  `,
  CANCELLED: css`
    background: ${theme.colors.dangerBg};
    color: ${theme.colors.error};
  `,
  CONVERTED: css`
    background: #e9e9e9;
    color: #6b6b6b;
  `,
};

const statusLabels = {
  ACTIVE: "Vigente",
  EXPIRED: "Vencido",
  COMPLETED: "Completado",
  CANCELLED: "Cancelado",
  CONVERTED: "Convertido",
};

export const AdvanceStatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.4;
  ${({ $status }) => statusStyles[$status] || statusStyles.ACTIVE}
`;

export const getAdvanceStatusLabel = (status) => statusLabels[status] || status;