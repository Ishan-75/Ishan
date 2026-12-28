import React from 'react';

/**
 * Signature 8-arm geometric asterisk emblem inspired by the editorial reference.
 */
export default function AsteriskMark({ className = 'w-5 h-5', color = '#FF493D' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <line x1="50" y1="6" x2="50" y2="94" stroke={color} strokeWidth="11" strokeLinecap="square" />
      <line x1="6" y1="50" x2="94" y2="50" stroke={color} strokeWidth="11" strokeLinecap="square" />
      <line x1="18.9" y1="18.9" x2="81.1" y2="81.1" stroke={color} strokeWidth="11" strokeLinecap="square" />
      <line x1="81.1" y1="18.9" x2="18.9" y2="81.1" stroke={color} strokeWidth="11" strokeLinecap="square" />
    </svg>
  );
}
