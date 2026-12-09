import { useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * Reliable one-shot in-view detector for Motion scroll reveals.
 * Combines Motion's IntersectionObserver with a rAF/scroll fallback so
 * elements never remain stuck hidden on mobile browsers, webviews, or jumps.
 */
export function useReliableInView(ref, { disabled = false, amount = 'some' } = {}) {
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: true,
    amount,
  });
  const [fallbackRevealed, setFallbackRevealed] = useState(false);

  useEffect(() => {
    if (disabled || prefersReducedMotion || isInView || fallbackRevealed) {
      return undefined;
    }

    let rafId = null;

    const checkVisibility = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight || 0;
      if (rect.top < viewportHeight && rect.bottom > 0) {
        setFallbackRevealed(true);
      }
    };

    const scheduleCheck = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        checkVisibility();
      });
    };

    const initialRaf = window.requestAnimationFrame(checkVisibility);
    const timer = window.setTimeout(checkVisibility, 250);
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      window.cancelAnimationFrame(initialRaf);
      window.clearTimeout(timer);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [ref, disabled, prefersReducedMotion, isInView, fallbackRevealed]);

  return Boolean(prefersReducedMotion) || isInView || fallbackRevealed;
}
