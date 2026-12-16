import styled from "styled-components";
import { theme } from "./Theme";

//////////////////////////////////////////
// WRAPPER
//////////////////////////////////////////

export const Wrapper = styled.div`
  min-height: 100dvh;
  background: ${theme.colors.background};
  padding: 24px;
`;

//////////////////////////////////////////
// HEADER
//////////////////////////////////////////

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 12px;
`;

export const Title = styled.h1`
  font-size: 22px;
  font-weight: 700;
  font-family: var(--font-main);
  color: ${theme.colors.text};
  margin: 0;
`;

//////////////////////////////////////////
// CONTENT
//////////////////////////////////////////

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

//////////////////////////////////////////
// GROUP BAR
//////////////////////////////////////////

export const GroupBarWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

export const GroupBar = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 999px;
  padding: 5px;
  margin: 0 auto 20px;
  overflow-x: auto;
  max-width: 100%;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const GroupButton = styled.button`
  height: 34px;
  padding: 0 18px;
  border-radius: 999px;
  border: none;
  background: ${({ $active }) => ($active ? theme.colors.primary : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : theme.colors.textSecondary)};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.18s ease, color 0.18s ease;

  &:hover {
    color: ${({ $active }) => ($active ? "#fff" : theme.colors.text)};
  }

  &:active {
    transform: scale(0.97);
  }
`;

//////////////////////////////////////////
// BUTTONS
//////////////////////////////////////////

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

export const AddButton = styled.button`
  height: 32px;
  padding: 0 14px;
  border-radius: 18px;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
  }

  &:active {
    transform: scale(0.97);
  }
`;

//////////////////////////////////////////
// MODAL
//////////////////////////////////////////

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);

  display: flex;
  justify-content: center;
  align-items: center;

  z-index: 9999;

  backdrop-filter: blur(3px);

  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }
`;

export const ModalContent = styled.div`
  background: white;

  width: 640px;
  max-width: 95vw;

  max-height: 90vh;

  overflow-y: auto;

  border-radius: 26px;

  padding: 32px;

  box-shadow:
    0 24px 80px rgba(0,0,0,0.18);

  animation: scaleIn 0.2s ease;

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

export const ModalTitle = styled.h2`
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 28px;
  color: ${theme.colors.text};
  font-family: var(--font-main);
`;

//////////////////////////////////////////
// SECTIONS
//////////////////////////////////////////

export const Section = styled.div`
  border: 1px solid #ececec;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 18px;
`;

export const SectionTitle = styled.div`
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 18px;
  color: ${theme.colors.textSecondary};
`;

//////////////////////////////////////////
// ROWS
//////////////////////////////////////////

export const Row = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;

  gap: 14px;

  align-items: center;

  margin-bottom: 16px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

//////////////////////////////////////////
// LABEL
//////////////////////////////////////////

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

//////////////////////////////////////////
// INPUTS
//////////////////////////////////////////

export const ModalInput = styled.input`
  width: 100%;
  height: 46px;

  border-radius: 14px;
  border: 1px solid #dcdcdc;

  padding: 0 14px;

  font-size: 14px;

  outline: none;

  background: white;

  transition: all 0.2s ease;

  &:focus {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(91, 108, 255, 0.12);
  }

  &::placeholder {
    color: #aaa;
  }
`;

export const ModalSelect = styled.select`
  width: 100%;
  height: 46px;

  border-radius: 14px;
  border: 1px solid #dcdcdc;

  padding: 0 14px;

  font-size: 14px;
  font-weight: 500;

  background: white;

  outline: none;
  cursor: pointer;

  transition: all 0.2s ease;

  &:focus {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(91, 108, 255, 0.12);
  }

  &:disabled {
    background: #f7f7f7;
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

//////////////////////////////////////////
// DATE ROW
//////////////////////////////////////////

export const DatesGrid = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 18px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

//////////////////////////////////////////
// ACTIONS
//////////////////////////////////////////

export const ActionsRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;

  margin-top: 24px;
`;

//////////////////////////////////////////
// TABLE WRAPPER
//////////////////////////////////////////

export const TableWrapper = styled.div`
  height: 700px;
  width: 100%;
  background: ${theme.colors.background};
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid ${theme.colors.border};
`;

//////////////////////////////////////////
// TOTAL BAR
//////////////////////////////////////////

export const TotalBar = styled.div`
  margin-top: 14px;

  display: flex;
  justify-content: flex-end;
  align-items: center;

  gap: 12px;

  padding: 16px 20px;

  background: white;

  border-radius: 14px;

  border: 1px solid #eee;
`;

export const TotalText = styled.span`
  font-size: 18px;

  font-weight: ${({ $bold }) =>
    $bold ? 700 : 500};

  color: ${theme.colors.text};
`;

// Estilos para la parte de detalles
export const DetailButton = styled.button`
  height: 34px;
  padding: 0 12px;
  border: none;
  border-radius: 10px;
  background: #f3f4f6;
  color: #475569;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    background: #ebeef3;
    color: #0f172a;
  }
`;

export const DetailPopoverCard = styled.div`
  min-width: 360px;
  max-width: 420px;
  background: #e8eef6;
  border-radius: 16px;
  box-shadow: 0 22px 50px rgba(15, 23, 42, 0.25);
  padding: 18px 18px 14px;
  border: 1px solid #b8c5d6;
`;

export const DetailPopoverTitle = styled.h4`
  margin: 0 0 14px;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
`;

export const DetailPopoverTable = styled.div`
  width: 100%;
`;

export const DetailPopoverHead = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 12px;
  padding: 0 0 10px;
  border-bottom: 1px solid #e5e7eb;
  font-size: 13px;
  font-weight: 700;
  color: #475569;
`;

export const DetailPopoverRow = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
  color: #0f172a;

  &:last-child {
    border-bottom: none;
  }
`;

export const DetailMuted = styled.span`
  color: #64748b;
`;

export const StickyFilterBar = styled.div`
  position: sticky;
  bottom: 24px;
  display: flex;
  justify-content: center;
  z-index: 60;
  pointer-events: none; /* para no bloquear clicks en el área vacía a los lados */
  margin-top: 20px; /* separación del contenido de arriba cuando no está "pegado" */
`;
