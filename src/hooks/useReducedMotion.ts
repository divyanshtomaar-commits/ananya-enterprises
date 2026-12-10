/**
 * useReducedMotion
 *
 * Returns true if the user has requested reduced motion via OS/browser settings.
 * All animations must check this flag and provide a fallback.
 */
import { useState, useEffect } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReduced(e.matches);
    };

    // Modern API
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    // Legacy fallback
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  return prefersReduced;
}
