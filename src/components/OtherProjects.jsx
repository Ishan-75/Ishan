import React from 'react';
import { motion } from 'framer-motion';
import { IonCard, IonCardContent, IonChip } from '@ionic/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { OTHER_PROJECTS } from '../data/portfolioData';
import SpotlightCard from './reactbits/SpotlightCard';
import DecryptedText from './reactbits/DecryptedText';
import Magnet from './reactbits/Magnet';

export default function OtherProjects() {
  return (
    <section id="more-work" className="py-20 sm:py-28 lg:py-32 hairline-b">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16"
        >
          <p className="section-label mb-4 text-[#FF493D]">
            <DecryptedText text="03 / MORE WORK" />
          </p>
          <h2 className="font-display-tight text-[clamp(2.8rem,6.6vw,5.4rem)] uppercase text-[#F4F1EB]">
            MORE THINGS I&apos;VE <span className="text-[#FF493D]">BUILT</span>
            <span className="text-[#FF493D]">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OTHER_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
            >
              <SpotlightCard
                spotlightColor="rgba(255, 73, 61, 0.14)"
                className="h-full border border-[#242424] bg-[#0D0D0D] hover:border-[#FF493D] transition-colors"
              >
              <IonCard className="ishan-mini-card !border-0 !bg-transparent flex flex-col">
                <IonCardContent className="p-6 flex flex-col h-full relative z-20">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-[#FF493D] tracking-[0.18em]">
                      / {project.index}
                    </span>
                    <Magnet strength={0.3}>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="w-9 h-9 rounded-full border border-[#2C2C2C] flex items-center justify-center text-[#999999] hover:text-[#090909] hover:bg-[#FF493D] hover:border-[#FF493D] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </Magnet>
                  </div>

                  <h3 className="font-display text-3xl uppercase tracking-wide text-[#F4F1EB] mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-[1.68] text-[#999999] mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <IonChip key={t} className="ishan-chip !text-[10px] !py-1 !px-2.5 !min-h-[24px]">
                        {t}
                      </IonChip>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 border-t border-[#1E1E1E] inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9D5CE] hover:text-[#FF493D] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                </IonCardContent>
              </IonCard>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
