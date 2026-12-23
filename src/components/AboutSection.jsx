import React from 'react';
import { CheckCircle2, Mail, Phone, MapPin, GraduationCap, ArrowUpRight } from 'lucide-react';
import { PROFILE, SUMMARY, ABOUT_PILLARS } from '../data/portfolioData';

export default function AboutSection({ onOpenResume }) {
  return (
    <section className="section section-white" id="about">
      <div className="container about-grid">
        <div className="about-main">
          <span className="eyebrow">About Me</span>
          <h2 className="section-title">
            Thoughtful engineering from database schema to pixel-clean UI.
          </h2>
          <p className="about-paragraph">{SUMMARY}</p>

          <ul className="pillar-list">
            {ABOUT_PILLARS.map((pillar) => (
              <li key={pillar}>
                <CheckCircle2 size={18} className="pillar-icon" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <div className="about-actions">
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => onOpenResume('formatted')}
            >
              <span>View Formatted Resume</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenResume('upload')}
            >
              <span>Upload Resume PDF</span>
            </button>
          </div>
        </div>

        <aside className="profile-snapshot-card" aria-label="Quick profile details">
          <div className="snapshot-header">
            <div className="snapshot-header-info">
              <span className="snapshot-tag">Developer Snapshot</span>
              <h3>{PROFILE.name}</h3>
              <p>{PROFILE.role}</p>
            </div>
            <div className="snapshot-portrait-wrap">
              <img
                src={PROFILE.profileImage}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                className="snapshot-portrait"
              />
            </div>
          </div>

          <div className="snapshot-list">
            <div className="snapshot-item">
              <div className="snapshot-icon">
                <GraduationCap size={17} />
              </div>
              <div>
                <span className="snapshot-label">Current Focus</span>
                <p>MCA · LJ University, Ahmedabad (2027)</p>
              </div>
            </div>

            <div className="snapshot-item">
              <div className="snapshot-icon">
                <MapPin size={17} />
              </div>
              <div>
                <span className="snapshot-label">Based In</span>
                <p>Ahmedabad · {PROFILE.hometown}</p>
              </div>
            </div>

            <div className="snapshot-item">
              <div className="snapshot-icon">
                <Mail size={17} />
              </div>
              <div>
                <span className="snapshot-label">Email</span>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </div>
            </div>

            <div className="snapshot-item">
              <div className="snapshot-icon">
                <Phone size={17} />
              </div>
              <div>
                <span className="snapshot-label">Phone</span>
                <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
              </div>
            </div>
          </div>

          <div className="snapshot-footer">
            <span>Seeking Web Developer &amp; Full-Stack Developer opportunities</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
