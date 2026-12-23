import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="brand-mark footer-mark">
            <span className="brand-monogram" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <span className="brand-text">
              <strong>{PROFILE.firstName}</strong> {PROFILE.lastName}
            </span>
          </div>
          <p className="footer-tagline">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-right">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-btn"
            aria-label="GitHub"
          >
            <GithubIcon size={17} />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-btn"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={17} />
          </a>
          <button
            type="button"
            className="footer-icon-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with React &amp; Vite.</p>
      </div>
    </footer>
  );
}
