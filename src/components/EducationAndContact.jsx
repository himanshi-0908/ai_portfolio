import React, { useState } from "react";
import { EDUCATION, PROFILE } from "../data/portfolioData.js";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  LinkedInIcon,
  MailIcon,
  XIcon,
} from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function EducationAndContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section id="education" className="section">
        <div className="container">
          <div className="edu-contact-grid">
            <Reveal>
              <article className="edu-card">
                <span className="section-eyebrow">04 · EDUCATION</span>
                <h2 className="edu-degree">{EDUCATION.degree}</h2>
                <p className="edu-university">{EDUCATION.university}</p>

                <div className="edu-meta-grid">
                  <div className="edu-stat-box">
                    <span className="edu-stat-label">TIMELINE</span>
                    <span className="edu-stat-val">{EDUCATION.period}</span>
                  </div>
                  <div className="edu-stat-box">
                    <span className="edu-stat-label">CGPA</span>
                    <span className="edu-stat-val">{EDUCATION.cgpa}</span>
                  </div>
                </div>

                <p className="edu-honors">{EDUCATION.honors}</p>

                <div className="edu-coursework">
                  <span className="coursework-label">Relevant Coursework</span>
                  <div className="tag-row">
                    {EDUCATION.coursework.map((course) => (
                      <span key={course} className="tech-pill">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={110}>
              <article id="contact" className="contact-card">
                <span className="section-eyebrow">05 · GET IN TOUCH</span>
                <h2 className="contact-title">
                  Let&apos;s build reliable <em className="serif-italic">AI systems</em> together.
                </h2>
                <p className="contact-lead">
                  Available for AI/ML Engineering, GenAI, and Python/FastAPI backend roles.
                  Reach out directly or inspect my full resume.
                </p>

                <div className="contact-details">
                  <div className="contact-row">
                    <div>
                      <span className="contact-label">EMAIL</span>
                      <a href={`mailto:${PROFILE.email}`} className="contact-value">
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className={`copy-btn ${copied ? "is-copied" : ""}`}
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <CheckIcon className="icon-xs" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="icon-xs" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="contact-row">
                    <div>
                      <span className="contact-label">PHONE</span>
                      <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="contact-value">
                        {PROFILE.phone}
                      </a>
                    </div>
                    <span className="contact-loc">{PROFILE.location}</span>
                  </div>
                </div>

                <div className="contact-actions">
                  <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                    <MailIcon className="icon-sm" />
                    <span>Send Email</span>
                    <ArrowUpRightIcon className="icon-xs" />
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <DownloadIcon className="icon-sm" />
                    <span>Resume PDF</span>
                  </a>
                </div>

                <div className="contact-socials">
                  <a
                    href="https://github.com/himanshi-0908"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <GithubIcon className="icon-xs" />
                    <span>github.com/himanshi-0908</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/himanshi1rana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <LinkedInIcon className="icon-xs" />
                    <span>linkedin.com/in/himanshi1rana</span>
                  </a>
                  <a
                    href="https://x.com/HimanshiRa89186"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <XIcon className="icon-xs" />
                    <span>@HimanshiRa89186</span>
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
