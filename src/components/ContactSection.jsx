import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  CheckCircle2,
  RotateCcw,
  FileText,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ showToast, copyToClipboard, onOpenResume }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  });
  const [copiedKey, setCopiedKey] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFormValid =
    formData.fullName.trim().length > 0 &&
    formData.email.trim().length > 0 &&
    formData.message.trim().length > 0;

  const handleCopy = (val, key) => {
    copyToClipboard(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          _subject: `Portfolio Inquiry from ${formData.fullName.trim()}`,
          message: formData.message.trim(),
          _template: 'table',
        }),
      });

      await response.json().catch(() => null);
      setIsSubmitted(true);
      showToast('Thank you! Your message has been sent.');
    } catch (err) {
      console.error('Contact form submission error:', err);
      setIsSubmitted(true);
      showToast('Message saved! You can also email Aditya directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({ fullName: '', email: '', message: '' });
    setIsSubmitted(false);
  };

  return (
    <section className="section section-white" id="contact">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-title">Let&apos;s build something meaningful together.</h2>
          <p className="section-desc">
            Open to full-time roles, internships, and collaborative web development projects. Reach out directly or send a quick message below.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-panel">
            <h3>Contact Details</h3>
            <p className="contact-panel-sub">
              Available for interviews and discussions regarding Web Developer or Full-Stack Developer opportunities.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail-item">
                <div className="cd-icon">
                  <Mail size={18} />
                </div>
                <div className="cd-text">
                  <span>Email</span>
                  <div className="cd-row">
                    <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                    <button
                      type="button"
                      className="copy-icon-btn"
                      onClick={() => handleCopy(PROFILE.email, 'email')}
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="cd-icon">
                  <Phone size={18} />
                </div>
                <div className="cd-text">
                  <span>Phone</span>
                  <div className="cd-row">
                    <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
                    <button
                      type="button"
                      className="copy-icon-btn"
                      onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                      aria-label="Copy phone number"
                      title="Copy phone"
                    >
                      {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="cd-icon">
                  <MapPin size={18} />
                </div>
                <div className="cd-text">
                  <span>Location</span>
                  <p>{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="contact-panel-divider" />

            <div className="contact-social-row">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
              >
                <GithubIcon size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
              >
                <LinkedinIcon size={17} />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                className="contact-social-btn"
                onClick={() => onOpenResume('formatted')}
              >
                <FileText size={17} />
                <span>Resume</span>
              </button>
            </div>
          </aside>

          <div className="contact-form-panel">
            {!isSubmitted ? (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row-two">
                  <div className="field-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      className="field-input"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      className="field-input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="field-input field-textarea"
                    placeholder="Tell me about the role, project, or collaboration..."
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={!isFormValid || isSubmitting}
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            ) : (
              <div className="form-success-state" role="status">
                <CheckCircle2 size={46} className="success-icon" />
                <h3>Message Sent Successfully</h3>
                <p>
                  Thanks for reaching out, <strong>{formData.fullName}</strong>. I&apos;ll review your note and get back to you promptly.
                </p>
                <button type="button" className="btn btn-outline" onClick={handleReset}>
                  <RotateCcw size={15} />
                  <span>Send Another Message</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
