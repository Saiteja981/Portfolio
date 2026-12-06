
import { MotionConfig } from "framer-motion";

// Components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import BackToTop from "./components/BackToTop.jsx";
import PageLoader from "./components/PageLoader.jsx";

// Sections
import Home from "./sections/Home.jsx";
import Statistics from "./sections/Statistics.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Education from "./sections/Education.jsx";
import Certifications from "./sections/Certifications.jsx";
import Experience from "./sections/Experience.jsx";
import Contact from "./sections/Contact.jsx";

function App() {
  return (
    <MotionConfig reducedMotion="user">

      {/* Page Loading Animation */}
      <PageLoader />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Accessibility */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main id="main-content" tabIndex={-1}>

        <Home />

        <Statistics />

        <About />

        <Skills />

        <Projects />

        <Education />

        <Certifications />

        <Experience />

        <Contact />

      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Back To Top Button */}
      <BackToTop />

    </MotionConfig>
  );
}

export default App;
