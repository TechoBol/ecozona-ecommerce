import { createGlobalStyle } from "styled-components";

import { theme, lightColors, darkColors, cssVars } from "./Theme";

export const GlobalStyle = createGlobalStyle`

  /* Colores del theme como variables CSS (ver Theme.jsx).
     Modo oscuro: <html data-theme="dark"> (solo en la tienda). */
  :root {
    -webkit-tap-highlight-color: transparent;
    color-scheme: light;
    ${cssVars(lightColors)}
  }

  :root[data-theme="dark"] {
    color-scheme: dark;
    ${cssVars(darkColors)}
  }

  /* onda del cambio de modo (utils/colorMode): se anima solo la foto nueva,
     encima de la vieja, sin el fundido que el navegador pone por defecto */
  :root.ez-wave::view-transition-old(root),
  :root.ez-wave::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }
  :root.ez-wave::view-transition-old(root) {
    z-index: 1;
  }
  :root.ez-wave::view-transition-new(root) {
    z-index: 2;
  }

  /* mapa de entrega en oscuro: se oscurecen solo las calles, no los marcadores */
  :root[data-theme="dark"] .leaflet-tile-pane {
    filter: invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9);
  }

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }

  html, body, #root {
    height: 100%;
    width: 100%;
    background-color: ${theme.colors.surface};
    font-family: "Bricolage Grotesque", "Poppins", sans-serif;
  }

  button,
  input,
  textarea,
  select {
    font-family: inherit;
  }

  img {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
    pointer-events: none;
  }

  .qr-button {
    color: #000 !important;
    border: 2px solid #F20C1F !important;
  }

  .qr-button:focus {
    box-shadow: none !important;
  }

`;