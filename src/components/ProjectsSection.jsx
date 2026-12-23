import React, { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';

const FILTERS = ['All', 'Full-Stack', 'Frontend'];

export default function ProjectsSection({ onOpenProject }) {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filtered =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <section className="section section-white" id="projects">
      <div className="container">
        <div className="section-heading-row">
          <div className="section-heading-compact">
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-desc">
              Real-world applications built with authentication, structured databases, and responsive modern interfaces.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selectedFilter === filter}
                className={`filter-tab ${selectedFilter === filter ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <article className="project-card" key={project.id}>
              <div
                className="project-preview-wrap"
                onClick={() => onOpenProject(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(project.id);
                  }
                }}
                aria-label={`Inspect ${project.title}`}
              >
                <ProjectMockup projectId={project.id} />
                <div className="project-hover-bar">
                  <span>View Case Study</span>
                  <ArrowUpRight size={15} />
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta-line">
                  <span className="project-badge">{project.badge}</span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-tech-wrap">
                  {project.tech.map((tech) => (
                    <span className="tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-dark btn-sm"
                    onClick={() => onOpenProject(project.id)}
                  >
                    <Info size={14} />
                    <span>Details</span>
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
