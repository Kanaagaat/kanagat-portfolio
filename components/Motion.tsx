'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Reveals below-the-fold [data-reveal] elements on scroll and pauses offscreen orbit animations. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          reveal.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.92) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 520ms cubic-bezier(.2,.7,.3,1), transform 520ms cubic-bezier(.2,.7,.3,1)';
      reveal.observe(el);
    });

    const orbit = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).style.animationPlayState = e.isIntersecting ? 'running' : 'paused';
    });
    document.querySelectorAll('[data-orbit]').forEach((el) => orbit.observe(el));

    return () => {
      reveal.disconnect();
      orbit.disconnect();
    };
  }, [pathname]);

  return null;
}
