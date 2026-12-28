import React, { useState, useCallback, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { IonToast } from '@ionic/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VelocityMarquee from './components/reactbits/VelocityMarquee';
import SelectedWork from './components/SelectedWork';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import OtherProjects from './components/OtherProjects';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectDetailModal from './components/ProjectDetailModal';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '' });

  const showToast = useCallback((message) => {
    setToast({ open: true, message });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      showToast(`Email copied: ${PROFILE.email}`);
    } catch {
      showToast(`Copy failed — email: ${PROFILE.email}`);
    }
  }, [showToast]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2600);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleResumeDownload = useCallback(() => {
    showToast('Downloading Ishan_R_Resume.docx');
  }, [showToast]);

  const handleLinkedInClick = useCallback(() => {
    showToast('Add your LinkedIn URL in src/data/portfolioData.js');
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090909] text-[#F4F1EB] flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero onResumeDownload={handleResumeDownload} />
          <VelocityMarquee />
          <SelectedWork onSelectProject={setSelectedProject} />
          <AboutSection />
          <SkillsSection />
          <OtherProjects />
          <EducationSection />
          <ContactSection
            copied={copied}
            onCopyEmail={handleCopyEmail}
            onLinkedInClick={handleLinkedInClick}
          />
        </main>

        <Footer />

        {/* Project Case-Study Detail Modal (Ionic) */}
        <ProjectDetailModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
        />

        {/* Subtle confirmation toast (Ionic) */}
        <IonToast
          isOpen={toast.open}
          message={toast.message}
          duration={2600}
          position="bottom"
          className="ishan-toast"
          onDidDismiss={() => setToast((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </MotionConfig>
  );
}
