import styled from "styled-components";
import { theme } from "../Theme";

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(10, 7, 28, 0.45);

  backdrop-filter: blur(5px);
`;

export const ModalContainer = styled.div`
  width: min(680px, 100%);
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 20px;
  box-shadow:
    0 25px 70px rgba(0, 0, 0, 0.18);
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 22px;
  border-bottom: 1px solid ${theme.colors.border};
`;

export const ModalTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const ModalIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;

  background: ${({ $type }) => {
    if ($type === "sales") {
      return "rgba(19, 26, 114, 0.10)";
    }

    if ($type === "quotations") {
      return "rgba(84, 120, 200, 0.12)";
    }

    return "rgba(213, 138, 42, 0.12)";
  }};

  color: ${({ $type }) => {
    if ($type === "sales") {
      return theme.colors.primary;
    }

    if ($type === "quotations") {
      return "#5478C8";
    }

    return "#D58A2A";
  }};
`;

export const ModalTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const ModalSubtitle = styled.span`
  display: block;
  margin-top: 3px;
  font-size: 11px;
  color: ${theme.colors.textSecondary};
`;

export const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 9px;
  background: ${theme.colors.surface};
  color: ${theme.colors.textSecondary};
  cursor: pointer;

  &:hover {
    background: ${theme.colors.accentBg};
    color: ${theme.colors.text};
  }
`;

export const ModalBody = styled.div`
  padding: 10px 18px 18px;
  overflow-y: auto;
  max-height: calc(80vh - 90px);
  scrollbar-width: thin;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: 999px;
  }
`;

export const OperationItem = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 18px;
  padding: 15px 10px;
  border-bottom: 1px solid ${theme.colors.border};
  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${theme.colors.surface};
    border-radius: 10px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr auto;

    ${/* hide status naturally below */ ""}
  }
`;

export const OperationMain = styled.div`
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const OperationCode = styled.span`
  font-size: 11px;
  font-weight: 800;

  color: ${theme.colors.primary};
`;

export const OperationClient = styled.span`
  overflow: hidden;

  font-size: 13px;
  font-weight: 700;

  color: ${theme.colors.text};

  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const OperationMeta = styled.span`
  font-size: 10px;

  color: ${theme.colors.textSecondary};
`;

export const OperationAmount = styled.span`
  font-size: 13px;
  font-weight: 800;

  color: ${theme.colors.text};

  white-space: nowrap;
`;

export const OperationStatus = styled.span`
  padding: 5px 9px;

  border-radius: 999px;

  font-size: 9px;
  font-weight: 800;

  white-space: nowrap;

  text-transform: uppercase;

  background: ${({ $type }) => {
    if ($type === "sales") {
      return "rgba(19, 26, 114, 0.09)";
    }

    if ($type === "quotations") {
      return "rgba(84, 120, 200, 0.10)";
    }

    return "rgba(213, 138, 42, 0.10)";
  }};

  color: ${({ $type }) => {
    if ($type === "sales") {
      return theme.colors.primary;
    }

    if ($type === "quotations") {
      return "#5478C8";
    }

    return "#D58A2A";
  }};
`;

export const EmptyModal = styled.div`
  padding: 50px 20px;

  text-align: center;

  font-size: 12px;

  color: ${theme.colors.textSecondary};
`;