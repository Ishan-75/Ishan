import React, { useEffect, useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-';

/**
 * React Bits-inspired DecryptedText
 * Crisp monospace character-scramble reveal on viewport entry & hover.
 * Respects prefers-reduced-motion.
 */
export default function DecryptedText({
  text,
  className = '',
  speed = 28,
  scrambleOnHover = true,
}) {
  const [displayText, setDisplayText] = useState(text);
  const [hasAnimated, setHasAnimated] = useState(false);
  const spanRef = useRef(null);
  const intervalRef = useRef(null);

  const runScramble = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayText(text);
      return;
    }

    if (intervalRef.current) clearInterval(intervalRef.current);
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        setDisplayText(text);
      }
    }, speed);
  };

  useEffect(() => {
    const el = spanRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hasAnimated, text]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={scrambleOnHover ? runScramble : undefined}
      className={className}
      aria-label={text}
    >
      {displayText}
    </span>
  );
}
