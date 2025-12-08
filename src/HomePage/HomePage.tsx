import IntroPage from "./IntroPage.tsx";
import Services from "./Services.tsx";
import CaseStudies from "./CaseStudies.tsx";
import WorkingProcess from "./WorkingProcess.tsx";
import Team from "./Team.tsx";
import Testimonials from "./Testimonials.tsx";
import Contact from "./Contact.tsx";
import Footer from "./Footer.tsx";

export default function HomePage() {
  return (
    <>
      <IntroPage />
      <Services />
      <CaseStudies />
      <WorkingProcess />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
