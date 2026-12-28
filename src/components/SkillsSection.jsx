import React from 'react';
import { motion } from 'framer-motion';
import { IonChip } from '@ionic/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-28 hairline-b bg-[#0B0B0B]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16"
        >
          <div>
            <p className="section-label mb-3">TECHNICAL STACK</p>
            <h2 className="font-display-tight text-[clamp(2.6rem,6vw,4.8rem)] uppercase text-[#F4F1EB]">
              SKILLS <span className="text-[#FF493D]">&amp;</span> TOOLS
              <span className="text-[#FF493D]">.</span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#777777]">
            No inflated percentages · Just tools I build with
          </p>
        </motion.div>

        {/* Minimal categorized rows */}
        <div className="divide-y divide-[#202020] border-t border-b border-[#202020]">
          {SKILL_CATEGORIES.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.05, duration: 0.45 }}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="font-mono text-[11px] text-[#FF493D]">
                  0{idx + 1}
                </span>
                <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9D5CE]">
                  {group.label}
                </h3>
              </div>

              <div className="md:col-span-9 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <IonChip key={skill} className="ishan-chip">
                    {skill}
                  </IonChip>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
