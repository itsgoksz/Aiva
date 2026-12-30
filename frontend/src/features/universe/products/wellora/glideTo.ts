import type { MouseEvent } from 'react';
import { animate } from 'framer-motion';

const NAV_HEIGHT = 88;

/** Click handler for in-page links: glides to the target, and hands control back the moment the visitor scrolls. */
export const glideTo = (id: string, { clearNav = false } = {}) => (event: MouseEvent<HTMLAnchorElement>) => {
  const target = document.getElementById(id);
  // Leave new-tab clicks and reduced-motion visitors to the browser's own link behaviour
  if (!target || event.metaKey || event.ctrlKey || event.shiftKey || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();

  const from = window.scrollY;
  const to = Math.max(0, from + target.getBoundingClientRect().top - (clearNav ? NAV_HEIGHT + 24 : 0));
  const glide = animate(from, to, {
    duration: Math.min(1.5, 0.8 + Math.abs(to - from) / 4000),
    ease: [0.65, 0, 0.2, 1],
    onUpdate: (y) => window.scrollTo({ top: y, behavior: 'instant' }),
  });

  const inputs = ['wheel', 'touchstart', 'keydown'] as const;
  const stop = () => glide.stop();
  inputs.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  glide.then(() => inputs.forEach((type) => window.removeEventListener(type, stop)));
};
