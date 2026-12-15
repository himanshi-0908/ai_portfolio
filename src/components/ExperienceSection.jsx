import React from "react";
import { EXPERIENCES } from "../data/portfolioData.js";
import Reveal from "./Reveal.jsx";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section section-tinted">
      <div className="container">
        <div className="section-split">
          <Reveal className="section-sticky-header">
            <span className="section-eyebrow">01 · WORK EXPERIENCE</span>
            <h2 className="section-title">
              Shipping production <em className="serif-italic">AI &amp; backend</em> systems
            </h2>
            <p className="section-lead">
              Hands-on industry experience building FastAPI services, permission-aware RAG
              pipelines, vector schemas in PostgreSQL, and automated data workflows.
            </p>
          </Reveal>

          <div className="timeline-list">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 90} className="timeline-item">
                <div className="timeline-rail" aria-hidden="true">
                  <span className={`timeline-dot ${exp.current ? "is-current" : ""}`} />
                </div>

                <article className="experience-card">
                  <div className="exp-header">
                    <div>
                      <div className="exp-meta-top">
                        <span className="exp-period">{exp.period}</span>
                        {exp.current && <span className="badge-live">Current Role</span>}
                      </div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">
                        {exp.company} <span className="dot-sep">·</span> {exp.location}
                      </p>
                    </div>
                  </div>

                  <ul className="exp-bullets">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
