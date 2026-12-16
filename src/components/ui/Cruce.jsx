import styled, { css } from "styled-components";
import { theme } from "./Theme";

// ── Paleta semántica ──────────────────────────────────
// origen = lo que sale (rojo apagado) · destino = lo que entra (verde)
const palette = {
  origin: "#DC5A4A",
  originBg: "#FDF2F1",
  originBorder: "#F3D4CF",
  destination: "#1F9D6E",
  destinationBg: "#EFFAF5",
  destinationBorder: "#C9EEDD",
  border: "#E7E5E2",
  surface: "#FBFAF8",
  muted: "#8B8680",
};

export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const SectionDivider = styled.div`
  height: 1px;
  background: ${palette.border};
  margin: 4px 0;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const Label = styled.label`
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: ${palette.muted};
`;

export const StockCard = styled.div`
  padding: 12px 14px;
  border-radius: 12px;
  background: ${palette.surface};
  border: 1px solid ${palette.border};
`;

export const StockText = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const NumberInput = styled.input`
  width: 100%;
  height: 44px;
  border-radius: 12px;
  border: 1.5px solid ${palette.border};
  padding: 0 12px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.15s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

export const PreviewCard = styled.div`
  padding: 16px 18px;
  border-radius: 16px;
  background: ${palette.surface};
  border: 1px dashed ${palette.border};
`;

export const AddToCartButton = styled.button`
  width: 100%;
  max-width: 320px;
  height: 52px;
  align-self: center;

  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  border: none;
  border-radius: 14px;

  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.01em;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
  box-shadow: 0 6px 16px rgba(61, 68, 201, 0.22);

  &:hover:not(:disabled) {
    box-shadow: 0 8px 20px rgba(61, 68, 201, 0.3);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

export const SecondaryButton = styled(AddToCartButton)`
  background: transparent;
  color: ${theme.colors.primary};
  border: 1.5px solid ${theme.colors.primary};
  box-shadow: none;

  &:hover:not(:disabled) {
    background: rgba(61, 68, 201, 0.06);
    box-shadow: none;
  }
`;

export const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 4px 5px 24px 5px;
`;

export const Wrapper = styled.div`
  height: 100dvh;
  background: ${theme.colors.background};
  padding: 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const ProductInput = styled.input`
  width: 100%;
  height: 44px;
  border-radius: 12px;
  border: 1.5px solid ${palette.border};
  padding: 0 12px;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
  background: #fff;
  transition: border-color 0.15s ease, background 0.15s ease;

  &:focus {
    border-color: ${theme.colors.primary};
  }

  &::placeholder {
    color: ${palette.muted};
  }
`;

export const SearchWrapper = styled.div`
  position: relative;
`;

export const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;

  background: white;
  border: 1px solid ${palette.border};
  border-radius: 14px;

  max-height: 260px;
  overflow-y: auto;
  z-index: 50;

  box-shadow: 0 10px 30px rgba(20, 20, 20, 0.1);
`;

export const DropdownItem = styled.div`
  padding: 12px 14px;
  cursor: pointer;
  border-bottom: 1px solid #f3f2f0;
  transition: background 0.1s ease;

  &:hover {
    background: ${palette.surface};
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const DropdownName = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

export const DropdownBarcode = styled.div`
  font-size: 12px;
  color: ${palette.muted};
`;

export const DropdownHint = styled.div`
  padding: 14px;
  text-align: center;
  color: ${palette.muted};
  font-size: 13px;
`;

// ── Fila origen/destino con acento de color + flecha central ──

export const ProductRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 10px;
  align-items: start;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;

    > .flow-arrow {
      transform: rotate(90deg);
      justify-self: center;
    }
  }
`;

const sideAccent = (color, bg, border) => css`
  border-left: 3px solid ${color};
  background: ${bg};
  border-radius: 0 12px 12px 0;
  border-top: 1px solid ${border};
  border-right: 1px solid ${border};
  border-bottom: 1px solid ${border};
  padding: 12px;
`;

export const OriginSide = styled.div`
  ${sideAccent(palette.origin, palette.originBg, palette.originBorder)}
`;

export const DestinationSide = styled.div`
  ${sideAccent(palette.destination, palette.destinationBg, palette.destinationBorder)}
`;

export const FlowArrow = styled.div.attrs({ className: "flow-arrow" })`
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${theme.colors.background};
  color: ${theme.colors.primary};
  border: 1.5px solid ${palette.border};
  margin-top: 30px;
  flex-shrink: 0;
`;

export const StockRow = styled.div`
  display: flex;
  gap: 12px;

  > div {
    flex: 1;
  }
`;

export const QuantityWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

export const QuantityInput = styled(NumberInput)`
  width: 160px;
  text-align: center;
  font-size: 20px;
  font-weight: 700;
`;

export const Header = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  padding: 0 10px;
  margin-bottom: 20px;
`;

export const Title = styled.h1`
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  font-family: var(--font-main);
`;

export const SelectInput = styled.select`
  width: 100%;
  height: 44px;
  border-radius: 12px;
  border: 1.5px solid ${palette.border};
  padding: 0 12px;
  font-size: 14px;
  background: white;
  outline: none;
  transition: border-color 0.15s ease;

  &:focus {
    border-color: ${theme.colors.primary};
  }
`;

// ── Lista de cruces en carrito ──────────────────────────

export const CrossListHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CrossCount = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: ${theme.colors.primary};
  border-radius: 999px;
  padding: 2px 9px;
`;

export const CrossListItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid ${palette.border};
  border-radius: 12px;
  background: #fff;
  font-size: 13px;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${palette.muted};
  }
`;

export const CrossFlow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 13px;
`;

export const CrossProductTag = styled.span`
  font-weight: 700;
  color: ${(p) => (p.$side === "origin" ? palette.origin : palette.destination)};
`;

export const CrossStockDelta = styled.span`
  font-size: 12px;
  color: ${palette.muted};
`;

export const CrossQty = styled.div`
  font-size: 12px;
  font-weight: 700;
  color: ${theme.colors.primary};
  background: ${palette.surface};
  border-radius: 8px;
  padding: 3px 9px;
  white-space: nowrap;
`;

export const RemoveButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 6px;
  border-radius: 8px;
  transition: background 0.12s ease;

  &:hover {
    background: ${palette.originBg};
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 22px 12px;
  border: 1.5px dashed ${palette.border};
  border-radius: 14px;
  color: ${palette.muted};
  font-size: 13px;
`;

export const StickyFooter = styled.div`
  position: sticky;
  bottom: -1px;
  background: linear-gradient(
    to top,
    #fff 55%,
    rgba(255, 255, 255, 0)
  );
  padding-top: 18px;
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;