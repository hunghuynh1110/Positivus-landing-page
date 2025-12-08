//import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import "./index.css";

import HomePage from "./HomePage/HomePage.tsx";
import AboutUs from "./AboutUsPage/AboutUs.tsx";

import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "Space Grotesk, sans-serif",
  },
});

createRoot(document.getElementById("root")!).render(
  <ThemeProvider theme={theme}>
    {/* <HomePage /> */}

    <AboutUs />
  </ThemeProvider>
);
