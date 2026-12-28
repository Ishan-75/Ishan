import React from 'react';
import { motion } from 'framer-motion';
import { IonChip } from '@ionic/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import DecryptedText from './reactbits/DecryptedText';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28 lg:py-32 hairline-b">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Header column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="section-label mb-4 text-[#FF493D]">
              <DecryptedText text="04 / EDUCATION" />
            </p>
            <h2 className="font-display-tight text-[clamp(3rem,7vw,5.8rem)] uppercase text-[#F4F1EB]">
              MY <span className="text-[#FF493D]">BACKGROUND</span>
              <span className="text-[#FF493D]">.</span>
            </h2>
          </motion.div>

          {/* Editorial Timeline column */}
          <div className="lg:col-span-7">
            <div className="border-l border-[#2A2A2A] pl-7 sm:pl-10 space-y-12 relative">
              {EDUCATION.map((item) => (
                <motion.article
                  key={item.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {/* Timeline marker */}
                  <span
                    className="absolute -left-[34px] sm:-left-[46px] top-1.5 w-3 h-3 bg-[#FF493D] border-2 border-[#090909]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF493D]">
                      {item.period}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888]">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-wide text-[#F4F1EB] mb-2">
                    {item.degree}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:text-[15px] text-[#C7C3BC] mb-5">
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#FF493D]" aria-hidden="true" />
                      {item.institution}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#8A8A8A]">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>

                  <p className="text-[15px] leading-[1.75] text-[#9E9B94] max-w-[620px] mb-6">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.focus.map((area) => (
                      <IonChip key={area} className="ishan-chip">
                        {area}
                      </IonChip>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
