import React from "react";
import { PROFILE } from "../data/portfolioData.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>
            © 2026 {PROFILE.name} · {PROFILE.role}
          </span>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href="#about" className="footer-top-link">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
