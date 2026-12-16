'use client';

import { useEffect } from 'react';

/**
 * Reveals each content <section> (and any .reveal element) as it scrolls into
 * view, with a gentle rise + fade. Fully fail-safe: every section is observed
 * (so on-screen ones reveal straight away), and a safety timeout guarantees
 * nothing can ever stay hidden if the observer misbehaves. Skipped entirely
 * when the user prefers reduced motion.
 */
const ScrollReveal = () => {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const els = Array.from(
      document.querySelectorAll<HTMLElement>('main section, main .reveal'),
    );
    if (!els.length) return;

    const reveal = (el: Element) => el.classList.add('is-visible');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    els.forEach((el) => {
      el.classList.add('reveal-on-scroll');
      io.observe(el);
    });

    // Belt-and-suspenders: never let anything stay hidden.
    const safety = window.setTimeout(() => els.forEach(reveal), 2600);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return null;
};

export default ScrollReveal;
