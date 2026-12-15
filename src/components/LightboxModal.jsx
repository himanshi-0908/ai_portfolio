import React, { useEffect } from "react";
import { CloseIcon } from "./Icons.jsx";

export default function LightboxModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot preview`}
      onClick={onClose}
    >
      <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div>
            <h3 className="lightbox-title">{project.title}</h3>
            <p className="lightbox-subtitle">{project.subtitle}</p>
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close preview"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="lightbox-image-wrap">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="lightbox-image"
          />
        </div>

        <p className="lightbox-caption">{project.summary}</p>
      </div>
    </div>
  );
}
