import React from 'react';

/**
 * React Bits-inspired ShinyText
 * Subtle metallic sheen sweep across monochrome eyebrow text.
 */
export default function ShinyText({ text, className = '' }) {
  return (
    <span className={`rb-shiny-text ${className}`}>
      {text}
    </span>
  );
}
