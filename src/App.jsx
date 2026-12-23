import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';
import { NAV_LINKS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [projectModalId, setProjectModalId] = useState(null);
  const [resumeModalState, setResumeModalState] = useState({
    open: false,
    tab: 'formatted',
  });
  const [uploadedResume, setUploadedResume] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const copyToClipboard = useCallback(
    (text) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(`Copied: ${text}`))
          .catch(() => showToast(`Ready to copy: ${text}`));
      } else {
        showToast(text);
      }
    },
    [showToast]
  );

  const openResumeModal = useCallback((tab = 'formatted') => {
    setResumeModalState({ open: true, tab });
  }, []);

  const closeResumeModal = useCallback(() => {
    setResumeModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleUploadResume = useCallback(
    (file) => {
      setUploadedResume((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          name: file.name,
          size: file.size,
          isPdf: file.type === 'application/pdf' || /\.pdf$/i.test(file.name),
          url: URL.createObjectURL(file),
        };
      });
      showToast(`Uploaded: ${file.name}`);
    },
    [showToast]
  );

  const handleClearResume = useCallback(() => {
    setUploadedResume((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    showToast('Uploaded resume removed.');
  }, [showToast]);

  useEffect(() => {
    return () => {
      if (uploadedResume?.url) {
        URL.revokeObjectURL(uploadedResume.url);
      }
    };
  }, [uploadedResume]);

  // Active nav highlighting via scroll position
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const onScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ESC closes modals
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProjectModalId(null);
        closeResumeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeResumeModal]);

  // Lock body scroll when modal open
  useEffect(() => {
    const modalOpen = Boolean(projectModalId) || resumeModalState.open;
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [projectModalId, resumeModalState.open]);

  return (
    <div className="site-shell">
      <Navbar activeSection={activeSection} onOpenResume={openResumeModal} />

      <main>
        <HeroSection
          onOpenResume={openResumeModal}
          uploadedResume={uploadedResume}
        />
        <AboutSection onOpenResume={openResumeModal} />
        <ServicesSection />
        <ProjectsSection onOpenProject={(id) => setProjectModalId(id)} />
        <SkillsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection
          showToast={showToast}
          copyToClipboard={copyToClipboard}
          onOpenResume={openResumeModal}
        />
      </main>

      <Footer />

      <ProjectModal
        projectId={projectModalId}
        onClose={() => setProjectModalId(null)}
      />

      <ResumeModal
        isOpen={resumeModalState.open}
        initialTab={resumeModalState.tab}
        onClose={closeResumeModal}
        uploadedResume={uploadedResume}
        onUploadResume={handleUploadResume}
        onClearResume={handleClearResume}
      />

      <Toast toasts={toasts} />
    </div>
  );
}
