import { useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const pendingCallbacks = new Set();
let rafId = null;
let listenersAttached = false;

function runPendingChecks() {
  rafId = null;
  pendingCallbacks.forEach((cb) => cb());
}

function scheduleSharedCheck() {
  if (rafId !== null || pendingCallbacks.size === 0) return;
  rafId = window.requestAnimationFrame(runPendingChecks);
}

function attachSharedListeners() {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;
  window.addEventListener('scroll', scheduleSharedCheck, { passive: true });
  window.addEventListener('resize', scheduleSharedCheck, { passive: true });
}

function detachSharedListenersIfEmpty() {
  if (!listenersAttached || pendingCallbacks.size > 0) return;
  listenersAttached = false;
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  window.removeEventListener('scroll', scheduleSharedCheck);
  window.removeEventListener('resize', scheduleSharedCheck);
}

/**
 * Reliable one-shot in-view detector for Motion scroll reveals.
 * Shares a single passive scroll/resize listener across all active sections
 * so elements never remain stuck hidden without spamming mobile scroll handlers.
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

    pendingCallbacks.add(checkVisibility);
    attachSharedListeners();

    const initialRaf = window.requestAnimationFrame(checkVisibility);
    const timer = window.setTimeout(checkVisibility, 250);

    return () => {
      window.cancelAnimationFrame(initialRaf);
      window.clearTimeout(timer);
      pendingCallbacks.delete(checkVisibility);
      detachSharedListenersIfEmpty();
    };
  }, [ref, disabled, prefersReducedMotion, isInView, fallbackRevealed]);

  return Boolean(prefersReducedMotion) || isInView || fallbackRevealed;
}
