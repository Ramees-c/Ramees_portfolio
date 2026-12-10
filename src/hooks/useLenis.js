import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/**
 * Initializes Lenis smooth scrolling on desktop fine-pointer devices while
 * keeping native scrolling untouched on mobile/touch devices and respecting
 * prefers-reduced-motion.
 */
export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    )?.matches;

    const isTouchOrSmallViewport =
      window.matchMedia?.('(hover: none) and (pointer: coarse)')?.matches ||
      window.innerWidth < 768;

    if (prefersReducedMotion || isTouchOrSmallViewport) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}

/**
 * Jumps immediately to a target element ID or top of page without animated scrolling.
 */
export function scrollToTarget(targetId) {
  if (!targetId || targetId === '#top') {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return;
  }

  const cleanId = targetId.startsWith('#') ? targetId.slice(1) : targetId;
  const element = document.getElementById(cleanId);
  if (!element) return;

  const navOffset = window.innerWidth >= 768 ? -72 : -64;
  const scrollMargin = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;

  if (window.__lenis) {
    window.__lenis.scrollTo(element, {
      offset: scrollMargin ? 0 : navOffset,
      immediate: true,
      force: true,
    });
  } else if (scrollMargin) {
    element.scrollIntoView({ behavior: 'auto', block: 'start' });
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + navOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
  }
}
