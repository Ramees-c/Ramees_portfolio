import { useEffect, useState } from 'react';

const DESKTOP_MEDIA_QUERY = '(min-width: 768px) and (hover: hover) and (pointer: fine)';

/**
 * Tracks whether the viewport/device is a desktop fine-pointer environment.
 * Defaults to false on narrow/touch mobile devices to avoid heavy GPU/scroll effects.
 */
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const update = () => setIsDesktop(mq.matches);
    const raf = window.requestAnimationFrame(update);

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
      return () => {
        window.cancelAnimationFrame(raf);
        mq.removeEventListener('change', update);
      };
    }

    mq.addListener(update);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeListener(update);
    };
  }, []);

  return isDesktop;
}
