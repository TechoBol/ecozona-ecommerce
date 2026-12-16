import { createGlobalStyle } from "styled-components";

import { theme } from "./Theme";

export const GlobalStyle = createGlobalStyle`

  :root {
    -webkit-tap-highlight-color: transparent;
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