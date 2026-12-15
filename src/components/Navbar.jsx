import React, { useEffect, useState } from "react";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons.jsx";
import { PROFILE } from "../data/portfolioData.js";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

export default function Navbar({ activeSection, isScrolled, scrollProgress }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 860) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <div className="container nav-inner">
        <a href="#about" className="brand-mark" onClick={handleLinkClick}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">HIMANSHI</span>
          <span className="brand-divider" aria-hidden="true">/</span>
          <span className="brand-sub">AI · ML</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm desktop-only-btn"
          >
            <DownloadIcon className="icon-xs" />
            <span>Resume</span>
          </a>
          <a href="#contact" className="btn btn-primary btn-sm desktop-only-btn">
            Contact
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile backdrop + drawer */}
      <div
        className={`mobile-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <nav
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeSection === item.id ? "is-active" : ""}`}
              style={{ transitionDelay: mobileOpen ? `${idx * 40}ms` : "0ms" }}
              onClick={handleLinkClick}
            >
              <span>{item.label}</span>
              <span className="mobile-nav-index">0{idx + 1}</span>
            </a>
          ))}
        </div>

        <div className="mobile-drawer-cta">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-full"
            onClick={handleLinkClick}
          >
            <DownloadIcon className="icon-sm" />
            <span>Download Resume (PDF)</span>
          </a>
          <a
            href="#contact"
            className="btn btn-primary btn-full"
            onClick={handleLinkClick}
          >
            Get in Touch
          </a>
        </div>
      </nav>
    </header>
  );
}
