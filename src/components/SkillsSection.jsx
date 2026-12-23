import React from 'react';
import { Code2, Server, Layout, Database, Cpu } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS = {
  languages: Code2,
  backend: Server,
  frontend: Layout,
  'databases-tools': Database,
  'core-concepts': Cpu,
};

export default function SkillsSection() {
  return (
    <section className="section section-sand" id="skills">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Technical Toolkit</span>
          <h2 className="section-title">Skills &amp; Engineering Foundations</h2>
          <p className="section-desc">
            Practical experience across frontend libraries, server-side frameworks, relational and NoSQL databases, and computer science fundamentals.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            const isWide = group.id === 'core-concepts';
            return (
              <article
                className={`skill-card accent-${group.accent} ${isWide ? 'skill-card-wide' : ''}`}
                key={group.id}
              >
                <div className="skill-card-head">
                  <div className="skill-icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div className="skill-head-text">
                    <h3>{group.title}</h3>
                    <span className="skill-count">{group.skills.length} skills</span>
                  </div>
                  <span className="skill-pct">{group.level}%</span>
                </div>

                <div className="skill-meter" aria-hidden="true">
                  <div
                    className="skill-meter-fill"
                    style={{ width: `${group.level}%` }}
                  />
                </div>

                <div className="skill-pills">
                  {group.skills.map((skill) => (
                    <span className="skill-pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
