import React from 'react';
import { motion } from 'framer-motion';
import { IonChip } from '@ionic/react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';
import SpotlightCard from './reactbits/SpotlightCard';
import DecryptedText from './reactbits/DecryptedText';
import Magnet from './reactbits/Magnet';

export default function SelectedWork({ onSelectProject }) {
  return (
    <section id="work" className="py-20 sm:py-24 lg:py-28 border-b border-[#242424]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Reference-matched Section Header with [ 03 ] index on right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div>
            <p className="section-label mb-3 text-[#FF493D]">
              <DecryptedText text="01 / PORTFOLIO" />
            </p>
            <h2 className="font-display-tight text-[clamp(3.2rem,8vw,6.2rem)] uppercase text-[#F4F1EB]">
              SELECTED WORK
            </h2>
          </div>

          <span className="font-mono text-xs tracking-[0.2em] text-[#888888] sm:pb-2">
            [ 0{FEATURED_PROJECTS.length} ]
          </span>
        </motion.div>

        {/* Two-column editorial grid with React Bits SpotlightCard & Magnet controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-14 lg:gap-y-16">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isFull = project.span === 'full';
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={isFull ? 'lg:col-span-2' : 'lg:col-span-1'}
              >
                <SpotlightCard
                  as="article"
                  spotlightColor="rgba(255, 73, 61, 0.11)"
                  className="group flex flex-col h-full bg-[#090909]"
                >
                  {/* Rectangular Image / Preview with tiny dark numbered badge */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className={`relative block w-full text-left overflow-hidden bg-[#101010] border border-[#1E1E1E] group-hover:border-[#3A3A3A] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF493D] ${
                      isFull
                        ? 'aspect-[16/10] sm:aspect-[16/7.6]'
                        : 'aspect-[16/10.5]'
                    }`}
                  >
                    <ProjectPreview project={project} />
                    <span className="absolute top-3.5 left-3.5 z-10 bg-[#090909]/92 border border-[#2C2C2C] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[#F4F1EB]">
                      {project.number}
                    </span>
                  </button>

                  {/* Title Row + Magnetic Circular Arrow Button */}
                  <div className="pt-5 pb-5 border-b border-[#242424] flex items-start justify-between gap-4 relative z-20">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left focus-visible:outline-2 focus-visible:outline-[#FF493D]"
                      >
                        <h3
                          className={`font-display-tight uppercase text-[#F4F1EB] group-hover:text-[#FF493D] transition-colors ${
                            isFull
                              ? 'text-[clamp(2.2rem,4vw,3.4rem)]'
                              : 'text-[clamp(2rem,3.3vw,2.75rem)]'
                          }`}
                        >
                          {project.title}
                        </h3>
                      </button>
                      <p className="text-[13px] sm:text-sm text-[#8F8C86] mt-1.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <Magnet strength={0.32}>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`View ${project.title} details`}
                        className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#303030] bg-transparent text-[#F4F1EB] flex items-center justify-center transition-all duration-300 group-hover:bg-[#FF493D] group-hover:border-[#FF493D] group-hover:text-[#090909]"
                      >
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </Magnet>
                  </div>

                  {/* Short description, monochrome chips & repo/demo links */}
                  <div className="pt-4 flex flex-col gap-4 flex-1 relative z-20">
                    <p
                      className={`text-sm leading-[1.7] text-[#A29F98] ${
                        isFull ? 'max-w-[760px]' : ''
                      }`}
                    >
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <IonChip
                          key={tech}
                          className="ishan-chip !text-[10px] !py-1 !px-2.5 !min-h-[24px]"
                        >
                          {tech}
                        </IonChip>
                      ))}
                    </div>

                    <div className="mt-auto pt-1 flex flex-wrap items-center gap-5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8D4CD] hover:text-[#FF493D] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF493D] hover:text-[#F4F1EB] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
