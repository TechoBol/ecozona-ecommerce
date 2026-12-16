import styled, { css } from "styled-components";
import { colors, radius, media, pressable, card, primaryButton, fonts } from "./tokens";

/* ── Tienda: filtros + resultados ── */

export const StoreLayout = styled.div`
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr);
  gap: 32px;
  align-items: start;

  ${media.desktop} {
    grid-template-columns: 236px minmax(0, 1fr);
    gap: 20px;
  }
  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Results = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
`;

/* Desktop: tarjeta fija a la izquierda. Móvil: hoja que sube desde abajo */
export const FilterCard = styled.aside`
  ${card}
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: sticky;
  top: 16px;
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${media.tablet} {
    ${({ $open }) =>
      $open
        ? css`
            position: fixed;
            inset: auto 0 0 0;
            top: auto;
            z-index: 90;
            max-height: 86dvh;
            border-radius: 24px 24px 0 0;
            padding: 20px 18px calc(16px + env(safe-area-inset-bottom));
            box-shadow: 0 -12px 40px ${colors.shadowStrong};
          `
        : css`
            display: none;
          `}
  }
`;

export const FilterBackdrop = styled.div`
  display: none;

  ${media.tablet} {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 89;
    background: ${colors.overlay};
  }
`;

export const FilterTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;

  strong {
    font-size: 17px;
    font-weight: 600;
  }
  button {
    ${pressable}
    border: none;
    background: none;
    padding: 4px 0;
    color: ${colors.primary};
    font-size: 14px;
    font-weight: 600;
  }
`;

export const FilterGroup = styled.fieldset`
  margin: 0;
  padding: 16px 0;
  border: none;
  border-top: 1px solid ${colors.divider};
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:first-of-type {
    border-top: none;
    padding-top: 4px;
  }

  legend {
    float: left;
    width: 100%;
    padding: 0;
    margin-bottom: 8px;
    font-size: 15px;
    font-weight: 600;
    color: ${colors.text};
  }
`;

export const CheckRow = styled.label`
  ${pressable}
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  font-size: 14.5px;
  color: ${colors.text};

  input {
    appearance: none;
    width: 20px;
    height: 20px;
    margin: 0;
    flex-shrink: 0;
    border: 1.5px solid ${colors.textSecondary};
    border-radius: 5px;
    background: ${colors.surface};
    display: grid;
    place-content: center;
    cursor: pointer;
    transition: background 0.12s, border-color 0.12s;

    &::after {
      content: "";
      width: 10px;
      height: 6px;
      border: 2.4px solid ${colors.onAccent};
      border-top: none;
      border-right: none;
      transform: rotate(-45deg) translate(1px, -1px);
      opacity: 0;
    }
    &:checked {
      background: ${colors.primary};
      border-color: ${colors.primary};
    }
    &:checked::after {
      opacity: 1;
    }
    &:focus-visible {
      outline: 2px solid ${colors.text};
      outline-offset: 2px;
    }
  }

  span {
    flex: 1;
    min-width: 0;
  }
  small {
    color: ${colors.textDisabled};
    font-variant-numeric: tabular-nums;
  }
`;

export const ShowMore = styled.button`
  ${pressable}
  align-self: flex-start;
  padding: 4px 0;
  border: none;
  background: none;
  font-size: 13.5px;
  font-weight: 600;
  color: ${colors.text};
  text-decoration: underline;
  text-underline-offset: 3px;
`;

export const PriceInputs = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  input {
    width: 100%;
    min-width: 0;
    height: 44px;
    padding: 0 12px;
    box-sizing: border-box;
    border: 1px solid ${colors.border};
    border-radius: 10px;
    background: ${colors.surface};
    font-family: ${fonts.body};
    font-size: 14.5px;
    color: ${colors.text};
    outline: none;

    &:focus {
      border-color: ${colors.text};
    }
  }
  span {
    color: ${colors.textSecondary};
  }
`;

export const ApplyButton = styled.button`
  ${primaryButton}
  width: 100%;
  height: 48px;
  margin-top: 12px;
  border-radius: 12px;
  display: none;

  ${media.tablet} {
    display: inline-flex;
  }
`;

export const ResultsBar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  min-height: 40px;
  font-size: 14px;
  color: ${colors.textSecondary};

  /* sin filtros activos, en desktop la barra no deja un hueco */
  ${({ $empty }) =>
    $empty &&
    css`
      @media (min-width: 769px) {
        display: none;
      }
    `}
`;

export const ActiveChip = styled.button`
  ${pressable}
  height: 34px;
  padding: 0 12px 0 14px;
  border: 1px solid ${colors.divider};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: 13.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;

export const MobileFilterButton = styled.button`
  ${pressable}
  display: none;

  ${media.tablet} {
    height: 44px;
    padding: 0 16px;
    border: 1px solid ${colors.border};
    border-radius: 12px;
    background: ${colors.surface};
    color: ${colors.text};
    font-size: 14.5px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 8px;

    b {
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      box-sizing: border-box;
      border-radius: ${radius.pill};
      background: ${colors.primary};
      color: ${colors.onAccent};
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
  }
`;

export const Pager = styled.nav`
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;

  button {
    ${pressable}
    min-width: 44px;
    height: 44px;
    padding: 0 6px;
    border: 1px solid ${colors.border};
    border-radius: 12px;
    background: ${colors.surface};
    color: ${colors.text};
    font-size: 15px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  button[aria-current="page"] {
    background: ${colors.primary};
    border-color: ${colors.primary};
    color: ${colors.onAccent};
    font-weight: 700;
  }
  button:disabled {
    opacity: 0.4;
  }
  span {
    align-self: center;
    color: ${colors.textSecondary};
  }
`;
