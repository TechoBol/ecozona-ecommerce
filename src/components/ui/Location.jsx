import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* Página: mismo margen en todas las pantallas.
   $fill (desktop): la página ocupa exactamente el alto de la pantalla y
   el scroll queda dentro de la tabla (TableCard $fill). En móvil se ignora. */
export const Wrapper = styled.div`
  min-height: 100dvh;
  box-sizing: border-box;
  background: ${colors.background};
  padding: 28px 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${({ $fill }) =>
    $fill &&
    css`
      height: 100dvh;
      min-height: 0;
      overflow: hidden;
      padding-bottom: 24px;
    `}

  ${media.tablet} {
    height: auto;
    min-height: 100dvh;
    overflow: visible;
    gap: 12px;
    /* arriba poco: la barra superior ya da el aire (y lleva el título);
       abajo, espacio para la barra de acción fija */
    padding: 4px 16px 110px;
  }
`;

/* Encabezado: título (+ subtítulo) a la izquierda, acciones a la derecha */
export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
`;

export const HeaderActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-left: auto;
`;

/* En móvil se oculta: el nombre de la página ya está en la barra superior.
   $keepMobile: para un título que sí tiene que verse en móvil. */
export const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${colors.text};

  ${media.tablet} {
    font-size: 24px;
    ${({ $keepMobile }) => !$keepMobile && "display: none;"}
  }
`;

export const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 5px 100px 5px;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
`;

export const AddButton = styled.button`
  height: 44px;
  padding: 0 20px;
  border-radius: 22px;
  background: ${theme.colors.primary};
  color: ${colors.onAccent};
  border: none;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 10px ${colors.shadow};
  &:hover { opacity: 0.95; }
  &:active { transform: scale(0.97); }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0;
  width: 100%;
  height: 100vh;
  background: ${colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

export const ModalContent = styled.div`
  background: ${theme.colors.background};
  padding: 30px 25px 25px 25px;
  border-radius: 20px;
  width: 360px;
  position: relative;
  box-shadow: 0 10px 30px ${colors.shadowStrong};
  animation: scaleIn 0.2s ease;
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
`;

export const ModalTitle = styled.h3`
  margin-bottom: 20px;
  padding-right: 50px;
  font-size: 20px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 10px;
`;

export const ModalInput = styled.input`
  height: 48px;
  width: 100%;
  border-radius: 14px;
  border: 1px solid ${colors.border};
  padding: 0 14px;
  font-size: 14px;
  outline: none;
  background: ${theme.colors.background};
  transition: all 0.2s ease;
  &:focus {
    border-color: ${theme.colors.text};
    background: ${theme.colors.background};
  }
`;

export const ModalSelect = styled.select`
  height: 48px;
  width: 100%;
  border-radius: 14px;
  border: 1px solid ${colors.border};
  padding: 0 14px;
  font-size: 15px;
  font-weight: 500;
  background: ${theme.colors.background};
  cursor: pointer;

  &:focus {
    border-color: ${theme.colors.text};
  }
`;

export const SaveButton = styled.button`
  margin-top: 20px;
  height: 50px;
  border-radius: 25px;
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  box-shadow: 0 4px 12px ${colors.shadow};
  &:active { transform: scale(0.97); }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 14px; right: 14px;
  width: 36px; height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  &:hover { background: transparent; }
  &:active { transform: scale(0.9); }
`;

export const TotalBar = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  background: ${theme.colors.background};
  border-radius: 0 0 12px 12px;
  border-top: 1px solid ${colors.divider};
  padding: 14px 24px;
  margin-top: -1px;
  box-shadow: 0 2px 8px ${colors.shadow};
  font-family: var(--font-title);
`;

export const TotalText = styled.span`
  font-size: 20px;
  font-weight: ${({ $bold }) => ($bold ? 700 : 400)};
  color: ${theme.colors.text};
  font-family: var(--font-title);
`;

export const FiltersRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  align-items: center;
  flex-wrap: wrap;
`;

export const FilterInput = styled.input`
  height: 44px;
  flex: 1;
  border-radius: 14px;
  border: 1px solid ${colors.border};
  padding: 0 14px;
  font-size: 14px;
  outline: none;
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  transition: border-color 0.2s ease;
  &:focus { border-color: ${theme.colors.text}; }
  &::placeholder { color: ${theme.colors.textSecondary}; }
`;

export const DatePickerWrapper = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
  align-items: center;
    flex-wrap: nowrap;

  .MuiFormControl-root {
    flex: 1;
    min-width: 0;
  }
`;

export const ClearButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;
  &:hover { opacity: 0.9; }
  &:active { transform: scale(0.97); }
`;

//////////////////////////////////////////
// 🔹 ITEM ROW
//////////////////////////////////////////
export const ItemRow = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;

  ${ModalSelect} {
    flex: 1;
    min-width: 0;
  }
`;

//////////////////////////////////////////
// STOCK TEXT
//////////////////////////////////////////
export const StockText = styled.span`
  font-size: 12px;
  min-width: 55px;
  text-align: right;
  color: ${theme.colors.textSecondary};
`;

//////////////////////////////////////////
// 🔹 DELETE BUTTON
//////////////////////////////////////////
export const DeleteButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  color: ${colors.error};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    transform: scale(0.9);
  }
`;

//////////////////////////////////////////
// ADD ITEM BUTTON
//////////////////////////////////////////
export const AddItemButton = styled.button`
  height: 44px;
  border-radius: 14px;
  border: 1px dashed ${colors.border};
  background: transparent;
  cursor: pointer;
  font-weight: 500;
  color: ${theme.colors.text};

  &:hover {
    background: ${colors.background};
  }

  &:active {
    transform: scale(0.98);
  }
`;

//////////////////////////////////////////
// SMALL INPUT (CANTIDAD)
//////////////////////////////////////////
export const SmallInput = styled(ModalInput)`
  width: 70px;
  text-align: center;
  padding: 0;
`;

/* Estado con punto de color. Acepta status o $status:
   PENDING · DRAFT · APPROVED · REJECTED · CANCELLED */
const statusTones = {
  PENDING: { bg: colors.warningBg, fg: colors.warningStrong },
  DRAFT: { bg: colors.warningBg, fg: colors.warningStrong },
  APPROVED: { bg: colors.tealBg, fg: colors.teal },
  REJECTED: { bg: colors.primaryBg, fg: colors.errorStrong },
  CANCELLED: { bg: colors.background, fg: colors.textSecondary },
};
const statusTone = (p) =>
  statusTones[p.$status ?? p.status] || { bg: colors.background, fg: colors.text };

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: ${radius.pill};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  background: ${(p) => statusTone(p).bg};
  color: ${(p) => statusTone(p).fg};

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: currentColor;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: ${theme.colors.text};
`;

export const InfoLabel = styled.span`
  font-weight: 600;
`;

export const InfoValue = styled.span`
  color: ${theme.colors.textSecondary};
  text-align: right;
  margin-bottom: 5px ;
`;

export const Section = styled.div`
  margin-top: 10px;
`;

export const SectionTitle = styled.div`
  font-weight: 600;
  margin-bottom: 6px;
`;

export const ProductsBox = styled.div`
  border: 1px solid ${colors.divider};
  border-radius: 14px;
  padding: 10px;
  max-height: 180px;
  overflow-y: auto;
`;

export const ProductItem = styled.div`
  padding: 8px 0;
  border-bottom: 1px solid ${colors.divider};

  &:last-child {
    border-bottom: none;
  }
`;

export const ProductTop = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: 600;
`;

export const ProductMeta = styled.div`
  font-size: 12px;
  color: ${theme.colors.textSecondary};
`;

export const TotalContainer = styled.div`
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid ${colors.divider};
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  font-size: 16px;
`;

export const RejectTextarea = styled.textarea`
  width: 100%;
  min-height: 70px;
  border-radius: 14px;
  border: 1px solid ${colors.border};
  padding: 10px;
  font-size: 13px;
  margin-top: 10px;
  outline: none;

  &:focus {
    border-color: ${theme.colors.primary};
  }
`;

export const ActionsRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
`;
export const FilterButtonGroup = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;

  overflow-x: auto;
  overflow-y: hidden;
  padding: 4px 0 12px;
  margin-bottom: 20px;
  scrollbar-width: thin;
  scrollbar-color: ${colors.border} transparent;

  &::-webkit-scrollbar {
    height: 5px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.border};
    border-radius: 999px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: ${colors.textDisabled};
  }
`;

export const FilterButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 20px;

  background: ${({ $active }) => $active ? "${colors.primaryBg}" : theme.colors.background};
  color: ${({ $active }) => $active ? theme.colors.primary : theme.colors.text};
  font-size: 13px;
  font-weight: 700;

  white-space: nowrap;
  flex: 0 0 auto;
  cursor: pointer;
  transition: all 0.18s ease;
  box-shadow: 0 6px 16px ${colors.shadow};

  &:hover {
    color: ${theme.colors.primary};
    background: ${colors.primaryBg};
    transform: translateY(-1px);
  }
`;

//////////////////////////////////////////
// 🔹 TIPO DE CAMBIO
//////////////////////////////////////////
export const ExchangeRateWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 12px;
`;

export const ExchangeRateLabel = styled.span`
  font-size: 13px;
  color: ${theme.colors.textSecondary};
  white-space: nowrap;
`;

export const ExchangeRateInput = styled.input`
  width: 70px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid ${colors.border};
  outline: none;
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${theme.colors.primary};
  }
`;

//////////////////////////////////////////
// 🔹 GUARDAR CAMBIOS (grid)
//////////////////////////////////////////
export const GridSaveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 12px;
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  background: ${({ $hasChanges }) => ($hasChanges ? theme.colors.primary : "${colors.divider}")};
  color: ${({ $hasChanges }) => ($hasChanges ? theme.colors.background : "${colors.textSecondary}")};
  transition: opacity 0.2s ease;

  &:hover {
    opacity: ${({ disabled }) => (disabled ? 1 : 0.92)};
  }

  .spin {
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

//////////////////////////////////////////
// 🔹 BARRA DE EDICIÓN MASIVA
//////////////////////////////////////////
export const BulkEditBar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: ${colors.background};
  border-radius: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
`;

export const BulkEditLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const BulkInput = styled.input`
  width: ${({ $width }) => $width || "100px"};
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid ${colors.border};
  outline: none;
  background: ${theme.colors.background};
  color: ${theme.colors.text};

  &:focus {
    border-color: ${theme.colors.primary};
  }
`;

export const BulkApplyButton = styled.button`
  height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  font-weight: 600;
  cursor: pointer;

  &:hover { opacity: 0.9; }
  &:active { transform: scale(0.97); }
`;

export const BulkCancelButton = styled.button`
  height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid ${colors.border};
  background: transparent;
  color: ${theme.colors.text};
  font-weight: 500;
  cursor: pointer;

  &:hover { background: ${colors.background}; }
  &:active { transform: scale(0.97); }
`;

//////////////////////////////////////////
// 🔹 GRID CONTAINER
//////////////////////////////////////////
export const GridContainer = styled.div`
  height: 70vh;
  background: ${theme.colors.background};
  border-radius: 12px;
`;

//////////////////////////////////////////
// 🔹 CELDA EDITABLE DE GRID (input inline)
//////////////////////////////////////////
export const GridEditInput = styled.input`
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  padding: 0 8px;
  background: transparent;
  color: ${theme.colors.text};
`;

export const PageSurface = styled.div`
  min-height: 100dvh;
  background: ${theme.colors.background};
`;

export const PageWrapper = styled.div`
  padding: 20px;
  max-width: 1600px;
  margin: 0 auto;
`;

export const HeaderTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 260px;
  min-width: 0;

  ${media.tablet} {
    padding: 0 4px;
  }
`;


export const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};

  ${media.tablet} {
    font-size: 13px;
  }
`;

// Ya tienes ExchangeRateWrapper/Label/Input en Location.js.
// ExchangeRateBox es solo un alias de layout equivalente a ExchangeRateWrapper;
// si usas el mismo archivo puedes renombrar ExchangeRateWrapper -> ExchangeRateBox
// en el componente, o exportar este alias:
export const ExchangeRateBox = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${theme.colors.background};
  border: 1px solid ${colors.border};
  border-radius: 12px;
  padding: 6px 12px;
`;

////////////////////////////////////////////////////
// 🔹 PRODUCTS — barra de búsqueda, botón ícono y tarjetas resumen
////////////////////////////////////////////////////

export const SummaryHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
`;

export const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid ${colors.border};
  background: ${theme.colors.background};
  color: ${theme.colors.textSecondary};
  min-width: 260px;
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: ${theme.colors.text};
  flex: 1;
 
  &::placeholder {
    color: ${theme.colors.textSecondary};
  }
`;

export const IconActionButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border: none;
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
 
  &:hover {
    opacity: ${({ disabled }) => (disabled ? 0.6 : 0.9)};
  }
  &:active {
    transform: scale(0.96);
  }
`;

export const SummaryRow = styled.div`
  margin-bottom: 16px;
`;

export const PaymentSummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
`;

const cardVariants = {
  primary: { bg: colors.primaryBg, fg: colors.primary },
  danger: { bg: colors.errorBg, fg: colors.errorStrong },
  warning: { bg: colors.warningBg, fg: colors.warningStrong },
  success: { bg: colors.tealBg, fg: colors.teal },
};

export const PaymentSummaryCard = styled.div`
  border-radius: 14px;
  padding: 14px 16px;
  background: ${({ $variant }) => cardVariants[$variant]?.bg ?? theme.colors.background};
  box-shadow: 0 6px 16px ${colors.shadow};
`;

export const PaymentSummaryLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${theme.colors.textSecondary};
  margin-bottom: 6px;
`;

export const PaymentSummaryValue = styled.div`
  font-size: 22px;
  font-weight: 700;
  font-family: var(--font-title);
  color: ${({ $variant, $general }) =>
    $general
      ? theme.colors.text
      : cardVariants[$variant]?.fg ?? theme.colors.text};
`;

export const ActionsCell = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  width: 100%;
`;

/* Preferir ActionIcon de components/TableActions.styles (con tooltip) */
export const ActionIcon = styled.button`
  all: unset;
  display: flex;
  cursor: pointer;
  color: ${({ $variant }) =>
    $variant === "delete"
      ? colors.error
      : $variant === "edit"
        ? colors.primary
        : colors.text};
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.75;
  }
`;