import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';

export default function ProjectModal({ projectId, onClose }) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <span className="project-badge">{project.badge} · {project.year}</span>
            <h3 id="project-modal-title">{project.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-mockup-wrap">
            <ProjectMockup projectId={project.id} large />
          </div>

          <p className="modal-summary">{project.summary}</p>

          <div className="modal-section-box">
            <h4>Key Highlights &amp; Implementation</h4>
            <ul className="modal-highlights">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-tech-section">
            <h4>Technology Stack</h4>
            <div className="project-tech-wrap">
              {project.tech.map((tech) => (
                <span className="tech-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-footer-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <GithubIcon size={16} />
              <span>Explore on GitHub</span>
            </a>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
