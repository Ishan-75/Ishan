import React from 'react';
import { IonModal, IonButton, IonChip, IonBadge } from '@ionic/react';
import { X, Github, ExternalLink, CheckCircle2, Layers, TestTube2, Info } from 'lucide-react';
import { ProjectPreview } from './ProjectPreview';

export default function ProjectDetailModal({ project, isOpen, onClose }) {
  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onClose}
      className="ishan-modal"
    >
      {project && (
        <div className="flex flex-col h-full bg-[#0D0D0D] text-[#F4F1EB] overflow-hidden">
          {/* Top Modal Header */}
          <div className="px-5 sm:px-8 py-5 border-b border-[#242424] flex items-center justify-between gap-4 shrink-0 bg-[#090909]">
            <div className="flex items-center gap-3 min-w-0">
              <IonBadge className="ishan-badge">NO. {project.number}</IonBadge>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#999999] truncate">
                {project.category} · {project.year}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="w-9 h-9 border border-[#2C2C2C] text-[#D8D4CD] hover:border-[#FF493D] hover:text-[#FF493D] flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto">
            {/* Visual Preview Banner */}
            <div
              className={`w-full border-b border-[#242424] bg-[#090909] ${
                project.previewType === 'image'
                  ? 'h-[300px] sm:h-[420px]'
                  : 'min-h-[260px] sm:min-h-[300px]'
              }`}
            >
              <ProjectPreview project={project} expanded />
            </div>

            <div className="px-5 sm:px-8 py-7 sm:py-9 space-y-8">
              {/* Heading & Overview */}
              <div>
                <h2 className="font-display-tight text-[clamp(2.4rem,6vw,4.4rem)] uppercase text-[#F4F1EB] mb-2">
                  {project.title}
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF493D] mb-5">
                  {project.subtitle}
                </p>
                <p className="text-[15px] leading-[1.8] text-[#B5B2AB] max-w-[760px]">
                  {project.detailedDescription}
                </p>
              </div>

              {/* Repo honesty note if present (e.g. Salary Tracker) */}
              {project.repoNote && (
                <div className="border-l-2 border-[#FF493D] bg-[#141414] px-4 py-3.5 flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#FF493D] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#C7C3BC]">
                    {project.repoNote}
                  </p>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h3 className="section-label mb-3 text-[#F4F1EB]">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {[...project.technologies, ...(project.extraTags || [])].map((tech) => (
                    <IonChip key={tech} className="ishan-chip">
                      {tech}
                    </IonChip>
                  ))}
                </div>
              </div>

              {/* Verified Features */}
              <div>
                <h3 className="section-label mb-4 text-[#F4F1EB]">
                  Implemented Features &amp; Capabilities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#B8B5AE] border border-[#1E1E1E] bg-[#111111] p-3.5"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#FF493D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture & Verification */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[#242424] bg-[#101010] p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF493D] mb-2">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Architecture Flow</span>
                  </div>
                  <p className="font-mono text-xs leading-relaxed text-[#D8D4CD]">
                    {project.architecture}
                  </p>
                </div>

                <div className="border border-[#242424] bg-[#101010] p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF493D] mb-2">
                    <TestTube2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verification &amp; Status</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#B8B5AE]">
                    {project.testing}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="px-5 sm:px-8 py-4 border-t border-[#242424] bg-[#090909] flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-3">
              <IonButton
                className="ishan-btn-primary"
                fill="solid"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>View on GitHub</span>
              </IonButton>

              {project.liveUrl && (
                <IonButton
                  className="ishan-btn-outline"
                  fill="outline"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </IonButton>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#888888] hover:text-[#F4F1EB] transition-colors"
            >
              Close [ESC]
            </button>
          </div>
        </div>
      )}
    </IonModal>
  );
}
