'use client';

import { ReactLenis } from 'lenis/react';
import { cancelFrame, frame } from 'motion';
import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import type { LenisRef } from 'lenis/react';

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);

    return () => cancelFrame(update);
  }, []);

  /**
   * Anchor glide. Next.js App Router intercepts clicks on same-document
   * `<a href="#…">` links and performs its own instant scroll, which fights
   * Lenis. A capture-phase listener runs before that handler: it scrolls with
   * `lenis.scrollTo` (respecting each section's scroll-margin-top) and marks
   * the event handled so neither Next nor the browser teleports the page.
   */
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const section = document.getElementById(hash.slice(1));
      if (!section) return;

      event.preventDefault();
      const lenis = lenisRef.current?.lenis;
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const top = section.getBoundingClientRect().top + window.scrollY - margin;

      if (lenis) {
        lenis.scrollTo(top);
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
      history.pushState(null, '', hash);
    }

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        // Semakin kecil lerp = semakin lambat & smooth gerakan scroll.
        // Jangan set `duration`: kalau ada, dia menimpa lerp dan scroll jadi cepat/snappy.
        lerp: 0.07,
        smoothWheel: true,
      }}
      autoRaf={false}
      ref={lenisRef}
    >
      {children}
    </ReactLenis>
  );
}
