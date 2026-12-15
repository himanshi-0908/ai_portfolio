import React from "react";
import { SKILL_GROUPS } from "../data/portfolioData.js";
import Reveal from "./Reveal.jsx";

export default function SkillsSection() {
  return (
    <section id="skills" className="section section-tinted">
      <div className="container">
        <Reveal className="section-head-centered">
          <span className="section-eyebrow">03 · TECHNICAL CAPABILITIES</span>
          <h2 className="section-title">
            Core stack across <em className="serif-italic">AI, APIs</em> &amp; data engineering
          </h2>
          <p className="section-lead">
            End-to-end engineering toolkit from embedding generation and vector storage to
            containerized FastAPI services and model monitoring.
          </p>
        </Reveal>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 80}>
              <article className="skill-card">
                <div className="skill-card-head">
                  <span className="skill-index">0{idx + 1}</span>
                  <div>
                    <h3 className="skill-title">{group.title}</h3>
                    <p className="skill-subtitle">{group.subtitle}</p>
                  </div>
                </div>

                <div className="skill-tag-cloud">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
