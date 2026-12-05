'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';

const sessionKey = 'portfolio-preloader-seen';

export function LandingPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING');

  useEffect(() => {
    // Keydown listener to immediately clear session storage on Hard Refresh shortcut
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      const isShift = e.shiftKey;
      const isRKey = e.key === 'r' || e.key === 'R';
      const isF5 = e.key === 'F5';

      // Hard refresh shortcuts: Ctrl+Shift+R, Cmd+Shift+R, Shift+F5, Ctrl+F5
      if (
        (isCmdOrCtrl && isShift && isRKey) ||
        (isShift && isF5) ||
        (isCmdOrCtrl && isF5)
      ) {
        sessionStorage.removeItem(sessionKey);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Check navigation type to detect reload
    const navEntries = performance.getEntriesByType(
      'navigation'
    ) as PerformanceNavigationTiming[];
    const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';

    // If it's a normal refresh and session key exists, skip preloader
    const hasSeenPreloader = sessionStorage.getItem(sessionKey);
    if (hasSeenPreloader && isReload) {
      // Normal refresh -> skip preloader
      return;
    }

    // Otherwise (First visit OR Hard refresh where sessionKey was cleared), show preloader
    const showTimeout = window.setTimeout(() => setIsVisible(true), 0);

    const startTime = performance.now();
    const duration = 1850; // Progress counts from 0 to 100 over ~1.85s

    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const rawProgress = Math.min(elapsedTime / duration, 1);

      // Easing curve: easeOutCubic for smooth deceleration towards 100%
      const easedProgress = 1 - Math.pow(1 - rawProgress, 3);
      const currentVal = Math.floor(easedProgress * 100);

      setProgress(currentVal);

      // Dynamic status messages based on progress
      if (currentVal < 25) {
        setStatusText('INITIALIZING SYSTEMS');
      } else if (currentVal < 60) {
        setStatusText('LOADING ASSETS');
      } else if (currentVal < 90) {
        setStatusText('CONFIGURING INTERFACE');
      } else {
        setStatusText('SYSTEM READY');
      }

      if (rawProgress < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        // Hold briefly at 100% before triggering exit curtain (~350ms hold)
        setTimeout(() => {
          sessionStorage.setItem(sessionKey, 'true');
          setIsVisible(false);
        }, 350);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      window.clearTimeout(showTimeout);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-between overflow-hidden px-6 py-12 select-none"
          style={{ background: 'var(--public-canvas)' }}
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.55,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          aria-hidden="true"
        >
          {/* Engineering grid + signal glow, theme-adaptive */}
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                'linear-gradient(var(--public-grid) 1px, transparent 1px), linear-gradient(90deg, var(--public-grid) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage:
                'radial-gradient(ellipse 70% 60% at 50% 45%, #000 60%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 60% at 50% 45%, #000 60%, transparent 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 45% at 50% 48%, rgba(254,119,67,0.14), transparent 70%)',
            }}
          />

          {/* Top Header / Brand Tag */}
          <motion.div
            className="relative z-10 flex w-full max-w-5xl items-center justify-between font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--public-muted)' }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#fe7743]" />
              <span>NERD SIGNAL</span>
            </div>
            <span>v2.0 // 2026</span>
          </motion.div>

          {/* Center Visual Monogram & Counter Display */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-6 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              filter: 'blur(10px)',
              transition: { duration: 0.25 },
            }}
            transition={{ duration: 0.5 }}
          >
            {/* Terminal monogram — same identity as the navbar wordmark */}
            <div className="relative">
              <div className="absolute -inset-1 animate-pulse rounded-2xl bg-[#fe7743]/40 opacity-70 blur-md" />
              <div
                className="relative grid size-16 place-items-center rounded-2xl border shadow-2xl backdrop-blur-xl"
                style={{
                  background: 'var(--public-surface)',
                  borderColor: 'rgba(254, 119, 67, 0.5)',
                }}
              >
                <Terminal
                  className="size-7 text-[#fe7743]"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Large Sleek Percentage Counter */}
            <div
              className="flex items-baseline justify-center font-mono font-bold tracking-tighter"
              style={{ color: 'var(--public-ink)' }}
            >
              <span className="text-6xl transition-all duration-75 sm:text-7xl md:text-8xl">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="ml-1 text-2xl text-[#fe7743] sm:text-3xl">
                %
              </span>
            </div>

            {/* Dynamic Status Text */}
            <div className="flex h-5 items-center justify-center overflow-hidden">
              <motion.p
                key={statusText}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-xs font-semibold uppercase tracking-[0.3em]"
                style={{ color: 'var(--public-muted)' }}
              >
                {statusText}
              </motion.p>
            </div>
          </motion.div>

          {/* Bottom Progress Bar */}
          <motion.div
            className="relative z-10 flex w-full max-w-xs flex-col items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div
              className="w-full overflow-hidden rounded-full border p-0.5"
              style={{
                background: 'var(--public-elevated)',
                borderColor: 'var(--public-line)',
              }}
            >
              <div
                className="h-full rounded-full shadow-[0_0_14px_rgba(254,119,67,0.7)]"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #fe7743, #ffb08a)',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
