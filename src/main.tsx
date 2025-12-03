//import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import "./index.css";
import IntroPage from "./IntroPage.tsx";
import Services from "./Services.tsx";
import CaseStudies from "./CaseStudies.tsx";
import WorkingProcess from "./WorkingProcess.tsx";
import Team from "./Team.tsx";
import Testimonials from "./Testimonials.tsx";
import Contact from "./Contact.tsx";
import Footer from "./Footer.tsx";

import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "Space Grotesk, sans-serif",
  },
});

createRoot(document.getElementById("root")!).render(
  <ThemeProvider theme={theme}>
    <IntroPage />
    <br />
    <Services />
    <br />
    <CaseStudies />
    <WorkingProcess />
    <Team />
    <Testimonials />
    <Contact />
    <Footer />
  </ThemeProvider>
);
