import React from 'react';
import { motion } from 'framer-motion';
import { IonButton } from '@ionic/react';
import { ArrowDown, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ShinyText from './reactbits/ShinyText';
import DecryptedText from './reactbits/DecryptedText';
import Magnet from './reactbits/Magnet';
import TiltedCard from './reactbits/TiltedCard';

const lineVariants = {
  hidden: { opacity: 0, y: 34 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 + i * 0.1,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero({ onResumeDownload }) {
  return (
    <section
      id="top"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-14 border-b border-[#242424] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left column: Typography & Magnetic CTAs */}
          <div className="min-w-0 flex flex-col items-start z-10 py-4 lg:py-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="section-label flex items-center gap-3 mb-6 sm:mb-7"
            >
              <span
                className="inline-block w-6 h-[1.5px] bg-[#FF493D] shrink-0"
                aria-hidden="true"
              />
              <ShinyText text={PROFILE.roleLabel} />
            </motion.p>

            <h1 className="font-display-tight text-[clamp(3.6rem,7.8vw,8.1rem)] uppercase select-none mb-7 sm:mb-8 max-w-full">
              <motion.span
                custom={0}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="block text-[#F4F1EB]"
              >
                BUILDING
              </motion.span>
              <motion.span
                custom={1}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="block text-[#FF493D]"
              >
                DIGITAL
              </motion.span>
              <motion.span
                custom={2}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="block text-[#FF493D]"
              >
                EXPERIENCES.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[460px] text-[15px] sm:text-[16px] leading-[1.68] text-[#B5B2AB] mb-8 sm:mb-10"
            >
              {PROFILE.heroSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <Magnet strength={0.22} className="w-full sm:w-auto">
                <IonButton
                  className="ishan-btn-primary w-full sm:w-auto"
                  href="#work"
                  fill="solid"
                >
                  <span>Explore my work</span>
                  <ArrowDown className="w-4 h-4 ml-2.5" aria-hidden="true" />
                </IonButton>
              </Magnet>

              <Magnet strength={0.18} className="w-full sm:w-auto">
                <IonButton
                  className="ishan-btn-outline w-full sm:w-auto"
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  fill="outline"
                  onClick={onResumeDownload}
                >
                  <Download className="w-4 h-4 mr-2.5" aria-hidden="true" />
                  <span>Download resume</span>
                </IonButton>
              </Magnet>
            </motion.div>
          </div>

          {/* Right column: Studio B&W Portrait of Ishan inside dark circular halo (matches reference) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.16, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 relative flex flex-col items-center justify-center"
          >
            <TiltedCard maxTilt={5} className="w-full max-w-[470px]">
              <div className="relative w-full aspect-[4/5] flex items-end justify-center overflow-hidden bg-[#090909]">
                <img
                  src="/images/ishan-portrait.webp"
                  alt="Black and white studio portrait of Ishan R framed against a dark charcoal circular halo"
                  width={1024}
                  height={1280}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top select-none pointer-events-none"
                  style={{
                    maskImage:
                      'linear-gradient(to bottom, black 76%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 76%, transparent 100%)',
                  }}
                />

                {/* Soft bottom & side edge blend into #090909 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 72% at 50% 45%, transparent 56%, rgba(9,9,9,0.72) 100%)',
                  }}
                />

                {/* Subtle editorial caption */}
                <div className="absolute bottom-3 right-3 sm:right-4 flex items-center gap-2 bg-[#090909]/80 px-2.5 py-1 border border-[#242424]">
                  <span className="w-1.5 h-1.5 bg-[#FF493D] inline-block" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5B2AB]">
                    <DecryptedText text="ISHAN R · PTU '29" speed={30} />
                  </span>
                </div>
              </div>
            </TiltedCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
