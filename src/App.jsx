import React, { useMemo, useState } from "react";
import EducationAndContact from "./components/EducationAndContact.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import LightboxModal from "./components/LightboxModal.jsx";
import Navbar from "./components/Navbar.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import { useActiveSection, useScrollProgress } from "./hooks/usePortfolioHooks.js";

export default function App() {
  const sectionIds = useMemo(
    () => ["about", "experience", "projects", "skills", "education", "contact"],
    [],
  );
  const { progress, isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(sectionIds);
  const [inspectedProject, setInspectedProject] = useState(null);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        scrollProgress={progress}
      />

      <main id="main-content">
        <Hero />
        <ExperienceSection />
        <ProjectsSection onInspectImage={setInspectedProject} />
        <SkillsSection />
        <EducationAndContact />
      </main>

      <Footer />

      <LightboxModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}
