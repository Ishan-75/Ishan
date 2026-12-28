import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import AsteriskMark from './AsteriskMark';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
        scrolled || menuOpen
          ? 'bg-[#090909]/95 backdrop-blur-md border-[#242424]'
          : 'bg-[#090909]/85 backdrop-blur-sm border-[#1A1A1A]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between">
        {/* Brand mark — Coral asterisk + Condensed wordmark (matches reference) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group"
          aria-label="ISHAN.DEV home"
        >
          <AsteriskMark
            className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90"
            color="#FF493D"
          />
          <span className="font-display text-[26px] tracking-[0.04em] leading-none text-[#F4F1EB] pt-0.5">
            ISHAN.DEV
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#D8D4CD] hover:text-[#F4F1EB] transition-colors relative group py-1"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 h-px w-0 bg-[#FF493D] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="text-[13px] font-semibold text-[#FF493D] hover:text-[#F4F1EB] transition-colors inline-flex items-center gap-1"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#242424] text-[#F4F1EB] hover:border-[#FF493D] hover:text-[#FF493D] transition-colors"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#090909] border-t border-[#242424]"
          >
            <div className="px-5 py-5 flex flex-col divide-y divide-[#1E1E1E]">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 flex items-center justify-between font-display text-3xl tracking-wide text-[#F4F1EB] hover:text-[#FF493D] transition-colors"
                >
                  <span>{link.label.toUpperCase()}</span>
                  <span className="font-mono text-xs text-[#999999] tracking-[0.18em]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="pt-5 pb-2 flex items-center justify-between font-display text-3xl tracking-wide text-[#FF493D]"
              >
                <span>CONTACT</span>
                <ArrowUpRight className="w-6 h-6" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
