import React from 'react';
import { Layers, Globe, Server, Database } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  layers: Layers,
  globe: Globe,
  server: Server,
  database: Database,
};

export default function ServicesSection() {
  return (
    <section className="section section-sand" id="services">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Core Expertise</span>
          <h2 className="section-title">What I design, architect &amp; ship.</h2>
          <p className="section-desc">
            A balanced full-stack foundation covering modern responsive frontends, secure backend APIs, and structured relational or document databases.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon] || Layers;
            return (
              <article className="service-card" key={service.id}>
                <div className="service-card-top">
                  <div className="service-icon-wrap" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
