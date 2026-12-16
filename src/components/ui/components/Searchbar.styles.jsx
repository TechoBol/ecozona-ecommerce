import styled from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Buscador reutilizable: input pill + botón de escaneo circular ──
   Ocupa el 100% de su contenedor; el layout de cada page decide dónde va. ── */

export const SearchBar = styled.div`
  position: relative;
  width: 100%;
  max-width: 560px;
`;

export const SearchIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  color: ${colors.textSecondary};
  pointer-events: none;
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 52px 0 44px;
  border-radius: ${radius.pill};
  border: 1px solid ${colors.divider};
  background: ${colors.surface};
  font-family: inherit;
  font-size: 14px;
  color: ${colors.text};
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.15s, box-shadow 0.15s;

  &::placeholder {
    color: ${colors.textSecondary};
  }

  &:focus {
    border-color: ${colors.text};
    box-shadow: 0 0 0 3px ${colors.background};
  }

  /* 16px evita que iOS haga zoom al enfocar */
  ${media.tablet} {
    font-size: 16px;
  }
`;

export const ScanButton = styled.button`
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  padding: 0;
  background: ${colors.background};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, transform 0.1s;

  &:hover {
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
  }
  &:active {
    transform: translateY(-50%) scale(0.94);
  }
`;