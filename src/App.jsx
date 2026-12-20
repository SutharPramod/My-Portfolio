import { useState, useCallback, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from "./components/Education";
import WaterLoader from "./components/WaterLoader";

function App() {
  const [activeSection, setActiveSection] = useState("#hero");

  const handleSectionVisible = useCallback((sectionId) => {
    setActiveSection(sectionId);
  }, []);

  return (
    <div className="relative">
      <WaterLoader />
      <Navbar activeSection={activeSection} />
      <Hero onVisible={() => handleSectionVisible("#hero")} />
      <About onVisible={() => handleSectionVisible("#about")} />
      <Skills onVisible={() => handleSectionVisible("#skills")} />
      <Projects onVisible={() => handleSectionVisible("#projects")} />
      <Education onVisible={() => handleSectionVisible("#education")} />
      <Contact onVisible={() => handleSectionVisible("#contact")} />
      <Footer />
    </div>
  );
}

export default App;