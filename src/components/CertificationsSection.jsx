import React from 'react';
import {
  BarChart3,
  Sparkles,
  GitBranch,
  Terminal,
  Workflow,
  Cloud,
  BadgeCheck,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const CERT_ICONS = {
  'bar-chart': BarChart3,
  sparkles: Sparkles,
  'git-branch': GitBranch,
  terminal: Terminal,
  workflow: Workflow,
  cloud: Cloud,
};

export default function CertificationsSection() {
  return (
    <section className="section section-sand" id="certifications">
      <div className="container">
        <div className="section-heading-row">
          <div className="section-heading-compact">
            <span className="eyebrow">Continuous Learning</span>
            <h2 className="section-title">Certifications</h2>
            <p className="section-desc">
              Verified technical credentials across Generative AI, cloud computing, Linux scripting, DevOps, Git, and data visualization.
            </p>
          </div>

          <div className="cert-total-pill">
            <BadgeCheck size={17} />
            <span>{CERTIFICATIONS.length} Verified Credentials</span>
          </div>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = CERT_ICONS[cert.icon] || BadgeCheck;
            return (
              <article className="cert-card" key={cert.id}>
                <div className="cert-card-top">
                  <div className="cert-icon-wrap" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <span className="cert-year">{cert.year}</span>
                </div>

                <div className="cert-issuer-line">
                  <span className="cert-num">0{index + 1}</span>
                  <span className="cert-issuer">{cert.issuer}</span>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-desc">{cert.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
