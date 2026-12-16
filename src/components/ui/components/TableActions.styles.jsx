import styled, { css } from "styled-components";
import { theme } from "../Theme";

const { colors, radius, media } = theme;

/* ── Acciones de tabla: íconos circulares con tooltip ──
   Uso:
     <ActionsCell>
       <ActionIcon data-tip="Ver detalle" aria-label="Ver detalle" onClick={...}>
         <Eye size={16} />
       </ActionIcon>
     </ActionsCell>

   data-tip  → texto del tooltip (solo desktop, al pasar el mouse)
   $variant  → "delete" se pone rojo al pasar el mouse; el resto, negro. */

export const ActionsCell = styled.div`
  display: inline-flex;
  justify-content: ${({ $align }) => $align || "center"};
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 100%;
`;

const hoverByVariant = {
  delete: css`
    background: ${colors.errorBg};
    color: ${colors.errorStrong};
  `,
  default: css`
    background: ${colors.sidebarBg};
    color: ${colors.onAccent};
  `,
};

export const ActionIcon = styled.button`
  position: relative;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: ${colors.background};
  color: ${colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  -webkit-tap-highlight-color: transparent;

  svg {
    flex-shrink: 0;
  }

  &:hover:not(:disabled),
  &:focus-visible,
  &[aria-expanded="true"] {
    ${({ $variant }) => hoverByVariant[$variant] || hoverByVariant.default}
  }

  &:active:not(:disabled) {
    transform: scale(0.94);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* ── Tooltip (desktop) ── */
  &[data-tip]::after {
    content: attr(data-tip);
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translate(-50%, 4px);
    padding: 6px 10px;
    border-radius: ${radius.sm};
    background: ${colors.tooltipBg};
    color: ${colors.tooltipText};
    font-family: inherit;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.2;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    z-index: 20;
    transition: opacity 0.15s, transform 0.15s;
  }

  &[data-tip]::before {
    content: "";
    position: absolute;
    bottom: calc(100% + 3px);
    left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent;
    border-top-color: ${colors.tooltipBg};
    border-bottom: 0;
    pointer-events: none;
    opacity: 0;
    z-index: 20;
    transition: opacity 0.15s;
  }

  /* El último ícono (pegado al borde derecho de la tabla) abre su
     tooltip hacia la izquierda, así no se sale de la tabla ni genera scroll */
  &[data-tip]:last-child::after {
    left: auto;
    right: 0;
    transform: translateY(4px);
  }

  @media (hover: hover) {
    &[data-tip]:last-child:hover::after,
    &[data-tip]:last-child:focus-visible::after {
      transform: translateY(0);
    }

    &[data-tip]:hover::after,
    &[data-tip]:focus-visible::after {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    &[data-tip]:hover::before,
    &[data-tip]:focus-visible::before {
      opacity: 1;
    }
  }

  ${media.tablet} {
    width: 40px;
    height: 40px;
  }
`;
