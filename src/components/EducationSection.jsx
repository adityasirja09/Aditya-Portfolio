import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section className="section section-white" id="education">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Academic Background</span>
          <h2 className="section-title">Education Journey</h2>
          <p className="section-desc">
            Building strong theoretical and practical computer application foundations across Gujarat.
          </p>
        </div>

        <div className="education-timeline">
          {EDUCATION.map((item) => (
            <article
              className={`edu-card ${item.current ? 'is-current' : ''}`}
              key={item.degree}
            >
              <div className="edu-marker" aria-hidden="true">
                <GraduationCap size={18} />
              </div>

              <div className="edu-content">
                <div className="edu-top-row">
                  <div>
                    <h3 className="edu-degree">{item.degree}</h3>
                    <p className="edu-institution">
                      <strong>{item.institution}</strong>
                      <span className="edu-sep">·</span>
                      <span className="edu-loc">
                        <MapPin size={13} />
                        {item.location}
                      </span>
                    </p>
                  </div>

                  <div className="edu-badges">
                    <span className={`edu-score-badge ${item.current ? 'badge-accent' : ''}`}>
                      {item.score}
                    </span>
                    <span className="edu-period-badge">
                      <Calendar size={12} />
                      {item.period}
                    </span>
                  </div>
                </div>

                <p className="edu-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
