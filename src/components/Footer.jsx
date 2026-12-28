import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090909] border-t border-[#242424] py-8 sm:py-10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <a
          href="#top"
          className="font-display text-2xl tracking-[0.06em] text-[#F4F1EB] hover:text-[#FF493D] transition-colors"
        >
          ISHAN<span className="text-[#FF493D]">.</span>DEV
        </a>

        {/* Center */}
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] text-center">
          &copy; {year} {PROFILE.name}. All rights reserved.
        </p>

        {/* Right */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F1EB] hover:text-[#FF493D] transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
