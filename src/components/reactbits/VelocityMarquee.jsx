import React from 'react';

const ITEMS = [
  'REACT',
  'FASTAPI',
  'PYTHON',
  'SQLALCHEMY',
  'POSTGRESQL',
  'JAVASCRIPT',
  'NODE.JS',
  'EXPRESS.JS',
  'TAILWIND CSS',
  'MYSQL',
  'SQLITE',
  'C++',
];

/**
 * React Bits-inspired editorial marquee ticker
 * Thin, understated monochrome strip separating Hero & Selected Work.
 */
export default function VelocityMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="border-b border-[#242424] bg-[#0B0B0B] overflow-hidden py-3.5 select-none group"
      aria-label="Core technologies ticker"
    >
      <div className="rb-marquee-track flex items-center whitespace-nowrap w-max group-hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-7 pr-7 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8780]"
          >
            <span className="hover:text-[#F4F1EB] transition-colors">{item}</span>
            <span className="w-1.5 h-1.5 bg-[#FF493D] inline-block" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
