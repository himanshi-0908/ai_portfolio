import React, { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData.js";
import { useTypedText } from "../hooks/usePortfolioHooks.js";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  XIcon,
} from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

const PIPELINE_STEPS = [
  { step: "01", label: "Access Scope", value: "RBAC Verified" },
  { step: "02", label: "Hybrid Retrieval", value: "FAISS + pgvector" },
  { step: "03", label: "Grounded Eval", value: "Cited Sources" },
];

export default function Hero() {
  const typedRole = useTypedText(PROFILE.typedRoles);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const renderSocialIcon = (label) => {
    if (label === "GitHub") return <GithubIcon className="icon-sm" />;
    if (label === "LinkedIn") return <LinkedInIcon className="icon-sm" />;
    return <XIcon className="icon-sm" />;
  };

  return (
    <section id="about" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <Reveal delay={40}>
              <div className="eyebrow-pill">
                <span className="status-pulse" aria-hidden="true" />
                <span>{PROFILE.eyebrow}</span>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <h1 className="hero-headline">
                {PROFILE.headlinePrefix}{" "}
                <em className="hero-headline-serif">{PROFILE.headlineAccent}</em>{" "}
                {PROFILE.headlineSuffix}
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <div className="hero-typed-line" aria-live="polite">
                <span className="typed-prefix">&gt;_</span>
                <span className="typed-text">{typedRole}</span>
                <span className="typed-caret" aria-hidden="true" />
              </div>
            </Reveal>

            <Reveal delay={230}>
              <p className="hero-summary">{PROFILE.summary}</p>
            </Reveal>

            <Reveal delay={290}>
              <div className="hero-cta-row">
                <a href="#projects" className="btn btn-primary btn-lg">
                  <span>Explore Projects</span>
                  <ArrowUpRightIcon className="icon-sm" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <DownloadIcon className="icon-sm" />
                  <span>Resume PDF</span>
                </a>
                <a href="#contact" className="btn btn-ghost btn-lg">
                  <MailIcon className="icon-sm" />
                  <span>Contact</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="hero-social-row">
                {PROFILE.socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-chip"
                  >
                    {renderSocialIcon(item.label)}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} variant="scale" className="hero-aside">
            <div className="profile-dossier-card">
              <div className="dossier-header">
                <div className="avatar-ring">
                  <img
                    src={PROFILE.avatarUrl}
                    alt="Portrait illustration of Himanshi, AI/ML Engineer"
                    className="avatar-img"
                    width="84"
                    height="84"
                  />
                </div>
                <div className="dossier-identity">
                  <div className="dossier-name">{PROFILE.name}</div>
                  <div className="dossier-role">{PROFILE.role}</div>
                  <div className="dossier-location">
                    <MapPinIcon className="icon-xs" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="dossier-divider" />

              <div className="dossier-status-box">
                <div className="dossier-meta-label">CURRENTLY</div>
                <div className="dossier-meta-value">
                  Associate Software Engineer (AI/ML) · Agicent Technology
                </div>
                <div className="dossier-meta-sub">{PROFILE.availability}</div>
              </div>

              <div className="pipeline-widget" aria-label="Retrieval architecture highlight">
                <div className="pipeline-widget-head">
                  <span>RETRIEVAL PIPELINE</span>
                  <span className="pipeline-live-tag">PRODUCTION</span>
                </div>
                <div className="pipeline-stages">
                  {PIPELINE_STEPS.map((stage, idx) => (
                    <div
                      key={stage.step}
                      className={`pipeline-stage ${activeStage === idx ? "is-active" : ""}`}
                    >
                      <span className="stage-num">{stage.step}</span>
                      <div className="stage-body">
                        <span className="stage-label">{stage.label}</span>
                        <span className="stage-value">{stage.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="metrics-strip">
          {PROFILE.highlights.map((metric, idx) => (
            <Reveal key={metric.label} delay={120 + idx * 70} className="metric-card">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-detail">{metric.detail}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
