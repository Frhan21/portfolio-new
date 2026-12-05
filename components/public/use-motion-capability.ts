'use client';

import { useEffect, useState } from 'react';
import { getMotionCapability } from '@/lib/motion-capability';

export function useMotionCapability() {
  const [capability, setCapability] = useState(getMotionCapability());
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () =>
      setCapability(
        getMotionCapability({
          reducedMotion: reduced.matches,
          finePointer: fine.matches,
          width: window.innerWidth,
          webgl: typeof window.WebGLRenderingContext !== 'undefined',
        })
      );
    update();
    reduced.addEventListener('change', update);
    fine.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      reduced.removeEventListener('change', update);
      fine.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return capability;
}
