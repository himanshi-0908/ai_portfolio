import React, { useMemo, useState } from "react";
import { PROJECTS } from "../data/portfolioData.js";
import { ArrowUpRightIcon, ExpandIcon, GithubIcon } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

const FILTERS = ["All", "GenAI & RAG", "ML & Pipelines"];

export default function ProjectsSection({ onInspectImage }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects],
  );
  const standardProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects],
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head-row">
          <div>
            <span className="section-eyebrow">02 · SELECTED SYSTEMS &amp; PROJECTS</span>
            <h2 className="section-title">
              Retrieval platforms, <em className="serif-italic">ML models</em> &amp; pipelines
            </h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((filter) => {
              const count =
                filter === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`filter-tab ${activeFilter === filter ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  <span>{filter}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {featuredProjects.length > 0 && (
          <div className="featured-projects-grid">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 90}>
                <article className="featured-project-card">
                  <div className="browser-frame">
                    <div className="browser-chrome">
                      <span className="chrome-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="chrome-title">{project.title.toLowerCase()}.app</span>
                      <button
                        type="button"
                        className="inspect-btn"
                        onClick={() => onInspectImage(project)}
                        aria-label={`Inspect full screenshot of ${project.title}`}
                      >
                        <ExpandIcon className="icon-xs" />
                        <span>Inspect</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      className="screenshot-trigger"
                      onClick={() => onInspectImage(project)}
                      aria-label={`Open full preview for ${project.title}`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="project-screenshot"
                        loading="lazy"
                      />
                    </button>
                  </div>

                  <div className="featured-project-body">
                    <div className="project-card-top">
                      <div>
                        <span className="project-category-label">{project.category}</span>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-subtitle">{project.subtitle}</p>
                      </div>
                      <span className="badge-featured">{project.status}</span>
                    </div>

                    <p className="project-summary">{project.summary}</p>

                    <div className="metric-chip-row">
                      {project.metrics.map((m) => (
                        <span key={m} className="impact-chip">
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="project-card-foot">
                      <div className="tag-row">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="project-links">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn"
                          >
                            <GithubIcon className="icon-xs" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {standardProjects.length > 0 && (
          <div className="projects-grid">
            {standardProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 75}>
                <article className="project-card">
                  <div className="project-card-top">
                    <div>
                      <span className="project-category-label">{project.category}</span>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-subtitle">{project.subtitle}</p>
                    </div>
                    <span className="badge-live">{project.status}</span>
                  </div>

                  <p className="project-summary">{project.summary}</p>

                  <div className="metric-chip-row">
                    {project.metrics.map((m) => (
                      <span key={m} className="impact-chip">
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-foot">
                    <div className="tag-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-primary"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRightIcon className="icon-xs" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn"
                          aria-label={`${project.title} on GitHub`}
                        >
                          <GithubIcon className="icon-xs" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
