'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const EXCLUDED_PREFIXES = ['/dashboard', '/login', '/register', '/api'];
const MAX_DURATION_MS = 30 * 60 * 1000;

function isExcluded(pathname: string) {
  return EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

// Tracker pageview untuk halaman publik. Durasi dikirim sekali saat tab disembunyikan.
export default function SiteTracker() {
  const pathname = usePathname();
  const pageViewIdRef = useRef<string | null>(null);
  const startedAtRef = useRef<number>(0);
  const sentKeyRef = useRef<string | null>(null);

  const sendDuration = () => {
    const pageViewId = pageViewIdRef.current;
    if (!pageViewId) return;
    pageViewIdRef.current = null;
    const durationMs = Math.min(
      Math.round(performance.now() - startedAtRef.current),
      MAX_DURATION_MS
    );
    if (durationMs < 1000) return;
    try {
      navigator.sendBeacon(
        '/api/v1/track/duration',
        new Blob([JSON.stringify({ pageViewId, durationMs })], {
          type: 'application/json',
        })
      );
    } catch {
      /* beacon gagal diabaikan */
    }
  };

  useEffect(() => {
    if (isExcluded(pathname)) return;

    // Guard dedupe: efek ganda (StrictMode) dalam window 2 detik diabaikan.
    const dedupeKey = `${pathname}|${Math.floor(Date.now() / 2000)}`;
    if (sentKeyRef.current === dedupeKey) return;
    sentKeyRef.current = dedupeKey;

    sendDuration();
    startedAtRef.current = performance.now();

    fetch('/api/v1/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: pathname,
        referrer: document.referrer || undefined,
      }),
      keepalive: true,
    })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { pageViewId?: string };
        pageViewIdRef.current = data.pageViewId ?? null;
      })
      .catch(() => {
        /* tracking gagal diabaikan */
      });
  }, [pathname]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') sendDuration();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', sendDuration);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', sendDuration);
      sendDuration();
    };
  }, []);

  return null;
}
