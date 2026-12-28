import React from 'react';
import { motion } from 'framer-motion';
import {
  IonAccordionGroup,
  IonAccordion,
  IonItem,
  IonLabel,
} from '@ionic/react';
import { PROFILE } from '../data/portfolioData';
import DecryptedText from './reactbits/DecryptedText';

const APPROACH_ITEMS = [
  {
    value: 'architecture',
    title: 'How I structure full-stack applications',
    body: 'I separate React frontend state and UI components from backend business logic and ORM schemas — keeping validation, authentication, and audit rules firmly on the server.',
  },
  {
    value: 'learning',
    title: 'What I am currently focused on learning',
    body: 'Deepening database indexing and migration workflows, offline-first synchronization with conflict resolution, automated API testing, and building accessible editorial interfaces.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 hairline-b">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left column: Label & Oversized heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="section-label mb-4 text-[#FF493D]">
              <DecryptedText text="02 / ABOUT" />
            </p>
            <h2 className="font-display-tight text-[clamp(3.2rem,7.8vw,6.4rem)] uppercase text-[#F4F1EB]">
              HI, I&apos;M
              <br />
              <span className="text-[#FF493D]">ISHAN</span>
              <span className="text-[#F4F1EB]">.</span>
            </h2>

            {/* Compact fact line */}
            <div className="mt-8 pt-6 border-t border-[#242424] grid grid-cols-2 gap-6 max-w-[360px]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#777777]">
                  Degree
                </p>
                <p className="text-sm text-[#E4E0D8] mt-1 font-medium">
                  B.Tech Mechatronics
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#777777]">
                  Graduating
                </p>
                <p className="text-sm text-[#FF493D] mt-1 font-mono font-semibold">
                  {PROFILE.graduationYear}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Bio & Approach */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-lg sm:text-[21px] leading-[1.6] text-[#F4F1EB] font-light">
              I&apos;m a B.Tech Mechatronics Engineering student at{' '}
              <span className="text-[#FF493D] font-normal">
                Puducherry Technological University
              </span>
              , interested in full-stack development and building software that solves
              practical problems.
            </p>

            <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#A8A59E]">
              I enjoy working across frontend interfaces, backend APIs and database
              systems, turning ideas into functional applications.
            </p>

            <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#A8A59E]">
              My approach favors clean architecture over complexity: reliable REST APIs,
              clear relational schemas, thoughtful error handling, and responsive UIs
              that feel fast and intentional on every screen size. Outside of coursework,
              I like exploring automation scripts in Python, offline-first web patterns,
              and developer tooling.
            </p>

            {/* Ionic Accordion styled strictly for editorial aesthetic */}
            <div className="pt-4">
              <IonAccordionGroup className="ishan-accordion-group">
                {APPROACH_ITEMS.map((item) => (
                  <IonAccordion
                    key={item.value}
                    value={item.value}
                    className="ishan-accordion"
                  >
                    <IonItem slot="header">
                      <IonLabel className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em] text-[#F4F1EB] py-2">
                        {item.title}
                      </IonLabel>
                    </IonItem>
                    <div
                      slot="content"
                      className="pb-5 pr-4 text-sm sm:text-[15px] leading-[1.75] text-[#999999]"
                    >
                      {item.body}
                    </div>
                  </IonAccordion>
                ))}
              </IonAccordionGroup>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
