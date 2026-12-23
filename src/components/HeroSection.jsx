import React from 'react';
import {
  ArrowRight,
  Upload,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  ScanFace,
  Code2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE, HERO_HIGHLIGHTS } from '../data/portfolioData';

export default function HeroSection({ onOpenResume, uploadedResume }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero-section" id="top">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-accent">{PROFILE.name}</span>.
            <br />
            {PROFILE.headline}
          </h1>

          <p className="hero-subtitle">{PROFILE.tagline}</p>

          <div className="hero-ctas">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => scrollToSection('projects')}
            >
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={() => onOpenResume('upload')}
            >
              <Upload size={16} />
              <span>{uploadedResume ? 'Manage Resume' : 'Resume & Upload'}</span>
            </button>
          </div>

          <div className="hero-meta-row">
            <span className="hero-location">
              <MapPin size={15} />
              {PROFILE.location}
            </span>

            <div className="hero-socials">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="GitHub profile"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer workspace overview">
          <div className="studio-canvas">
            <div className="studio-card-main">
              <div className="studio-topbar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="studio-path">aditya.sirja / workspace</span>
                <span className="studio-badge">MCA &apos;27</span>
              </div>

              <div className="studio-profile-strip">
                <div className="studio-avatar">
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.name} portrait`}
                    className="studio-avatar-img"
                  />
                </div>
                <div>
                  <p className="studio-name">{PROFILE.name}</p>
                  <p className="studio-role">{PROFILE.role}</p>
                </div>
              </div>

              <div className="studio-stack-list">
                <div className="studio-project-row">
                  <div className="spr-icon spr-terracotta">
                    <ScanFace size={16} />
                  </div>
                  <div className="spr-body">
                    <strong>CampusERP Portal</strong>
                    <span>React 19 · Django REST · OpenCV</span>
                  </div>
                  <span className="spr-pill">AI + ERP</span>
                </div>

                <div className="studio-project-row">
                  <div className="spr-icon spr-teal">
                    <ShieldCheck size={16} />
                  </div>
                  <div className="spr-body">
                    <strong>Smart Hospital HMS</strong>
                    <span>Laravel · PHP · MySQL · RBAC</span>
                  </div>
                  <span className="spr-pill">Healthcare</span>
                </div>

                <div className="studio-project-row">
                  <div className="spr-icon spr-slate">
                    <Code2 size={16} />
                  </div>
                  <div className="spr-body">
                    <strong>Core Engineering</strong>
                    <span>Python · Java · Spring MVC · SQL</span>
                  </div>
                  <span className="spr-pill">Full-Stack</span>
                </div>
              </div>

              <div className="studio-footer-bar">
                <span className="studio-check">
                  <CheckCircle2 size={14} /> REST APIs &amp; JWT Security
                </span>
                <span className="studio-check">
                  <CheckCircle2 size={14} /> Mobile-First UI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero-stats-band">
          {HERO_HIGHLIGHTS.map((item) => (
            <div className="hero-stat-item" key={item.label}>
              <span className="hero-stat-value">{item.value}</span>
              <span className="hero-stat-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
