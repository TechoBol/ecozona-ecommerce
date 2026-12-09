import styled from "styled-components";
import { theme } from "./Theme";

const s = theme.colors;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${theme.colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

export const ModalContainer = styled.div`
  background: ${theme.colors.background};
  border-radius: 20px;
  width: 100%;
  max-width: 920px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(22, 38, 77, 0.25);
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 28px;
  background: linear-gradient(135deg, ${s.primary}, ${s.secondary});
  color: ${theme.colors.background};

  ${theme.media.tablet} {
    padding: 16px 20px;
  }
`;

export const HeaderTitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const HeaderEyebrow = styled.span`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.85;
`;

export const HeaderCode = styled.h2`
  font-size: 22px;
  font-weight: 800;
  margin: 0;
`;

export const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: none;
  background: rgba(255, 255, 255, 0.18);
  color: ${theme.colors.background};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

export const MetaBar = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  border-bottom: 1px solid ${theme.colors.border};
  background: ${s.accentBg};

  ${theme.media.tablet} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const MetaCell = styled.div`
  padding: 12px 16px;
  border-right: 1px solid ${theme.colors.border};

  &:last-child {
    border-right: none;
  }

  ${theme.media.tablet} {
    border-bottom: 1px solid ${theme.colors.border};

    &:nth-child(2n) {
      border-right: none;
    }
  }
`;

export const MetaLabel = styled.span`
  display: block;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${s.textSecondary};
  margin-bottom: 3px;
`;

export const MetaValue = styled.span`
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const MetaSubvalue = styled.span`
  display: block;
  font-size: 11px;
  color: ${s.textSecondary};
  margin-top: 1px;
`;

export const ModalBody = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 0;
  overflow-y: auto;

  ${theme.media.tablet} {
    grid-template-columns: 1fr;
  }
`;

export const LeftColumn = styled.div`
  padding: 24px 28px;
  border-right: 1px solid ${theme.colors.border};

  ${theme.media.tablet} {
    border-right: none;
    border-bottom: 1px solid ${theme.colors.border};
    padding: 20px;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 12px;
  font-weight: 700;
  color: ${s.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 12px 0;

  &:not(:first-child) {
    margin-top: 24px;
  }
`;

export const ProductList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ProductCard = styled.div`
  border: 1px solid ${theme.colors.border};
  border-radius: 14px;
  padding: 14px 16px;
  background: ${s.surface};
`;

export const ProductTopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const ProductName = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const ProductMeta = styled.span`
  display: block;
  font-size: 12px;
  color: ${s.textSecondary};
  margin-top: 2px;
`;

export const ProductSubtotal = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${s.primary};
  white-space: nowrap;
`;

export const RightColumn = styled.div`
  padding: 24px 28px;
  display: flex;
  flex-direction: column;

  ${theme.media.tablet} {
    padding: 20px;
  }
`;

export const SummaryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: ${s.textSecondary};
  padding: 6px 0;
`;

export const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  margin-top: 8px;
  border-top: 1px solid ${theme.colors.border};
  font-size: 16px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const PaymentHistoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 200px;
  overflow-y: auto;
`;

export const PaymentHistoryItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.background};
`;

export const PaymentHistoryInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
`;

export const PaymentHistoryCode = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const PaymentHistoryMeta = styled.span`
  font-size: 11px;
  color: ${s.textSecondary};
`;

export const PaymentHistoryAmount = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: ${s.primary};
  white-space: nowrap;
`;

export const ActionsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid ${theme.colors.border};
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1.5px solid ${({ $danger }) => ($danger ? theme.colors.error : theme.colors.border)};
  background: ${({ $danger }) => ($danger ? theme.colors.dangerBg : theme.colors.background)};
  color: ${({ $danger }) => ($danger ? theme.colors.error : theme.colors.text)};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.75;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;