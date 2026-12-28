import React from 'react';
import { motion } from 'framer-motion';
import { IonButton } from '@ionic/react';
import { Copy, Check, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import AsteriskMark from './AsteriskMark';
import DecryptedText from './reactbits/DecryptedText';
import Magnet from './reactbits/Magnet';

export default function ContactSection({ copied, onCopyEmail, onLinkedInClick }) {
  return (
    <section
      id="contact"
      className="relative bg-[#FF493D] text-[#090909] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column: Label, oversized heading, email & actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#090909]/85 mb-4 font-semibold">
              <DecryptedText text="05 / CONTACT" />
            </p>

            <h2 className="font-display-tight text-[clamp(4.4rem,13vw,10.5rem)] uppercase text-[#090909] mb-5">
              LET&apos;S TALK.
            </h2>

            <p className="max-w-[500px] text-base sm:text-lg font-medium leading-[1.55] text-[#090909]/85 mb-8">
              Have an opportunity, project or idea? Let&apos;s connect.
            </p>

            {/* Primary Email + Copy Button (exact reference layout) */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#090909] border-b-[1.5px] border-[#090909] pb-1 hover:opacity-70 transition-opacity break-all"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <Magnet strength={0.22}>
                <IonButton
                  className="ishan-btn-coral-outline"
                  fill="outline"
                  onClick={onCopyEmail}
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 mr-2" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 mr-2" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </IonButton>
              </Magnet>
            </div>

            {/* Social links row */}
            <div className="flex flex-wrap items-center gap-3">
              <IonButton
                className="ishan-btn-coral-dark"
                fill="solid"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-3.5 h-3.5 mr-2" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
              </IonButton>

              {PROFILE.linkedinUrl ? (
                <IonButton
                  className="ishan-btn-coral-outline"
                  fill="outline"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-3.5 h-3.5 mr-2" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                </IonButton>
              ) : (
                <IonButton
                  className="ishan-btn-coral-outline"
                  fill="outline"
                  onClick={onLinkedInClick}
                >
                  <Linkedin className="w-3.5 h-3.5 mr-2" aria-hidden="true" />
                  <span>LinkedIn</span>
                </IonButton>
              )}
            </div>
          </motion.div>

          {/* Right column: Crisp solid black 8-arm asterisk matching reference */}
          <motion.div
            initial={{ opacity: 0, rotate: -18, scale: 0.9 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:col-span-4 justify-end pr-6"
          >
            <AsteriskMark
              className="w-40 h-40 xl:w-48 xl:h-48 animate-slow-spin"
              color="#090909"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
