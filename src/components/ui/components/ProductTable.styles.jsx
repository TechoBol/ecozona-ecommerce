import styled from "styled-components";
import { theme } from "../Theme";

/* ── Envuelve toda la sección de productos; en desktop ocupa
   el grid-area "list" definido en Wrapper (Cart.js), evitando que
   elementos sueltos "se escapen" a la columna del summary. ── */
export const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
  width: 100%;
`;

export const TableHeadRow = styled.div`
  display: none;

  @media (min-width: 700px) {
    display: grid;
    grid-template-columns: 64px 1.6fr 90px 1.3fr 110px 90px 36px;
    align-items: center;
    gap: 12px;
    margin-top: 20px;
    padding: 0 14px 10px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${theme.colors.textSecondary};
  }
`;

export const ProductRows = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  margin-top: 14px;
`;

export const ProductRow = styled.div`
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 16px 14px;
  border-bottom: 1px solid ${theme.colors.border};

  @media (min-width: 700px) {
    grid-template-columns: 64px 1.6fr 90px 1.3fr 110px 90px 36px;
  }
`;

export const ProductImageBox = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 14px;
  background: ${theme.colors.surface};
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;

  @media (min-width: 700px) {
    grid-column: 2;
  }
`;

export const ProductNameBig = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${theme.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ProductMeta = styled.span`
  font-size: 12px;
  color: ${theme.colors.textSecondary};
`;

export const PriceCell = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};

  @media (max-width: 699px) {
    grid-column: 2;
    grid-row: 2;
  }
`;

export const LocationCell = styled.div`
  min-width: 0;

  @media (max-width: 699px) {
    grid-column: 1 / -1;
  }
`;

export const QtyStepper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${theme.colors.surface};
  border-radius: 999px;
  padding: 4px;

  @media (max-width: 699px) {
    grid-column: 3;
    grid-row: 1 / span 2;
    justify-self: end;
  }
`;

export const QtyStepBtn = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: ${theme.colors.background};
  color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${theme.colors.accentBg};
  }

  &:active {
    transform: scale(0.92);
  }
`;

export const QtyValue = styled.input`
  width: 28px;
  text-align: center;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const TotalCell = styled.div`
  font-size: 14px;
  font-weight: 800;
  color: ${theme.colors.primary};

  @media (max-width: 699px) {
    grid-column: 2;
    grid-row: 3;
  }
`;

export const RemoveButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: ${theme.colors.textSecondary};
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${theme.colors.dangerBg};
    color: ${theme.colors.error};
  }

  @media (max-width: 699px) {
    grid-column: 3;
    grid-row: 3;
    justify-self: end;
  }
`;

/* ── Barra inferior de acción: reemplaza el botón "Siguiente" gigante ── */
export const NextBar = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 16px 14px 8px;
`;

export const NextPillButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px 12px 24px;
  border-radius: 999px;
  border: none;
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 95, 2, 0.25);
  transition: background-color 0.15s ease, transform 0.1s ease;

  &:hover {
    background: ${theme.colors.secondary};
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  flex: 1;
  min-height: 60vh;
  color: ${theme.colors.textSecondary};
  gap: 10px;

  span {
    font-size: 44px;
  }

  h3 {
    margin: 0;
    color: ${theme.colors.text};
  }

  p {
    margin: 0;
    font-size: 14px;
  }
`;