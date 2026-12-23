import React, { useRef, useState } from 'react';
import {
  FileText,
  Upload,
  Printer,
  Download,
  Trash2,
  X,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import {
  PROFILE,
  SUMMARY,
  EDUCATION,
  SKILL_GROUPS,
  PROJECTS,
  CERTIFICATIONS,
} from '../data/portfolioData';

export default function ResumeModal({
  isOpen,
  initialTab = 'formatted',
  onClose,
  uploadedResume,
  onUploadResume,
  onClearResume,
}) {
  const [tab, setTab] = useState(initialTab);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  React.useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleFile = (file) => {
    if (!file) return;
    const allowed = /\.(pdf|doc|docx)$/i;
    if (!allowed.test(file.name)) {
      return;
    }
    onUploadResume(file);
    setTab('upload');
  };

  const formatBytes = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handlePrint = () => {
    setTab('formatted');
    setTimeout(() => window.print(), 120);
  };

  return (
    <div
      className="modal-overlay resume-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="modal-dialog modal-dialog-wide">
        <div className="modal-header no-print">
          <div className="resume-modal-title-group">
            <FileText size={20} className="text-accent" />
            <div>
              <h3 id="resume-modal-title">{PROFILE.name} — Resume Studio</h3>
              <p className="modal-sub">Preview, print as PDF, or upload your latest resume file</p>
            </div>
          </div>

          <div className="modal-header-actions">
            <button
              type="button"
              className="btn btn-dark btn-sm"
              onClick={handlePrint}
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close resume modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="resume-tabs no-print" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'formatted'}
            className={`resume-tab-btn ${tab === 'formatted' ? 'active' : ''}`}
            onClick={() => setTab('formatted')}
          >
            <FileText size={15} />
            <span>Formatted Resume</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'upload'}
            className={`resume-tab-btn ${tab === 'upload' ? 'active' : ''}`}
            onClick={() => setTab('upload')}
          >
            <Upload size={15} />
            <span>Upload Resume {uploadedResume ? '(1)' : ''}</span>
          </button>
        </div>

        <div className="modal-body">
          {tab === 'formatted' ? (
            <div className="resume-sheet" id="printable-resume">
              <header className="rs-header">
                <div>
                  <h1>{PROFILE.name.toUpperCase()}</h1>
                  <p className="rs-role">{PROFILE.role}</p>
                </div>
                <div className="rs-contacts">
                  <span>
                    <Phone size={12} /> {PROFILE.phoneRaw}
                  </span>
                  <span>
                    <Mail size={12} /> {PROFILE.email}
                  </span>
                  <span>
                    <GithubIcon size={12} /> {PROFILE.socials.githubLabel}
                  </span>
                  <span>
                    <LinkedinIcon size={12} /> {PROFILE.socials.linkedinLabel}
                  </span>
                  <span>
                    <MapPin size={12} /> {PROFILE.location}
                  </span>
                </div>
              </header>

              <section className="rs-section">
                <h2>Professional Summary</h2>
                <p>{SUMMARY}</p>
              </section>

              <section className="rs-section">
                <h2>Technical Skills</h2>
                {SKILL_GROUPS.map((group) => (
                  <p className="rs-skill-line" key={group.id}>
                    <strong>{group.title}:</strong> {group.skills.join(', ')}
                  </p>
                ))}
              </section>

              <section className="rs-section">
                <h2>Projects</h2>
                {PROJECTS.map((project) => (
                  <div className="rs-project" key={project.id}>
                    <div className="rs-project-head">
                      <h3>{project.title}</h3>
                      <span>{project.tech.join(' · ')}</span>
                    </div>
                    <ul>
                      {project.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="rs-section">
                <h2>Education</h2>
                {EDUCATION.map((edu) => (
                  <div className="rs-edu-row" key={edu.degree}>
                    <div>
                      <strong>{edu.degree}</strong> — {edu.institution}, {edu.location}
                    </div>
                    <span className="rs-meta">
                      {edu.period} · {edu.score}
                    </span>
                  </div>
                ))}
              </section>

              <section className="rs-section">
                <h2>Certifications</h2>
                <ul className="rs-certs">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id}>
                      <strong>{cert.title}</strong> — {cert.issuer} ({cert.year})
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <div className="upload-panel">
              <div
                className={`upload-dropzone ${isDragging ? 'is-dragging' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <div className="dropzone-icon">
                  <Upload size={26} />
                </div>
                <h4>Drop your resume here, or click to browse</h4>
                <p>Supports PDF, DOC, and DOCX files for instant preview and download in this session.</p>
                <span className="btn btn-primary btn-sm">Choose Resume File</span>
              </div>

              {uploadedResume && (
                <div className="uploaded-file-card">
                  <div className="ufc-head">
                    <div className="ufc-info">
                      <CheckCircle2 size={20} className="ufc-check" />
                      <div>
                        <strong>{uploadedResume.name}</strong>
                        <span>
                          {formatBytes(uploadedResume.size)} · Ready to preview &amp; download
                        </span>
                      </div>
                    </div>

                    <div className="ufc-actions">
                      <a
                        href={uploadedResume.url}
                        download={uploadedResume.name}
                        className="btn btn-dark btn-sm"
                      >
                        <Download size={14} />
                        <span>Download</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={onClearResume}
                      >
                        <Trash2 size={14} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  {uploadedResume.isPdf && (
                    <div className="pdf-preview-frame">
                      <iframe
                        src={uploadedResume.url}
                        title={`Preview of ${uploadedResume.name}`}
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="upload-tip-box">
                <strong>Want it hosted permanently on your site?</strong>
                <span>
                  Save your PDF file as <code>public/assets/{PROFILE.resumeFileName}</code> inside this project folder, or use <em>Print / Save PDF</em> from the Formatted Resume tab above.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
