"use client";

import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: system-ui, sans-serif;
    background: #f8f9fb;
    color: #222;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;
