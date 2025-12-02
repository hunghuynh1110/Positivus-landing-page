import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LandingPage from './LandingPage.tsx'
import Services from './Services.tsx'
import CaseStudies from './CaseStudies.tsx'
import WorkingProcess from './WorkingProcess.tsx'
import Team from './Team.tsx'
import Testimonials from './Testimonials.tsx'
import Contact from './Contact.tsx'
import Footer from './Footer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LandingPage />
    <Services />
    <CaseStudies />
    <WorkingProcess />
    <Team />
    <Testimonials />
    <Contact />
    <Footer />
  </StrictMode>,
)
