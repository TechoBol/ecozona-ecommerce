import styled, { css } from "styled-components";
import { theme } from "./Theme";

const { colors, radius, media } = theme;

/* ── Crear / editar producto ──
   Solo lo propio de esta página. Lo demás sale de los compartidos:
   Form.styles (FormSection, Field, TextInput, AffixField, DropArea...),
   Buttons.styles (IconButton, CircleButton, FloatingActionBar) y Location. */

/* Datos a la izquierda; imagen y clasificación a la derecha.
   En móvil una columna, ordenada con $order de cada FormSection. */
export const ProductLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 16px;
  align-items: start;

  ${media.desktop} {
    grid-template-columns: minmax(0, 1fr) 340px;
  }

  ${media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

export const ProductColumn = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${media.tablet} {
    display: contents;
  }
`;

/* Ganancia por unidad + margen. $negative: el precio no cubre el costo */
export const MarginNote = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 16px;
  font-size: 13px;
  color: ${colors.text};
  background: ${colors.tealBg};

  > svg {
    flex-shrink: 0;
    color: ${colors.teal};
  }

  > span {
    flex: 1;
    min-width: 0;
  }

  > strong {
    flex-shrink: 0;
    padding: 3px 9px;
    border-radius: ${radius.pill};
    background: ${colors.surface};
    font-size: 12.5px;
    font-weight: 600;
    color: ${colors.teal};
  }

  ${({ $negative }) =>
        $negative &&
        css`
      background: ${colors.primaryBg};

      > svg,
      > strong {
        color: ${colors.errorStrong};
      }
    `}
`;

/* Foto elegida */
export const ImagePreview = styled.img`
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid ${colors.divider};
  background: ${colors.background};

  ${media.tablet} {
    height: 200px;
  }
`;

/* Botones debajo de la imagen (Elegir / Tomar foto · Cambiar / Quitar) */
export const ImageButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;

  /* los <label> que abren el selector de archivos */
  > label {
    cursor: pointer;
  }
`;

export const HiddenFileInput = styled.input`
  display: none;
`;
