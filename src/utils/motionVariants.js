// Shared Framer Motion animation curves, viewport configs, and reusable variants.
// Keeping these centralized guarantees consistent pacing across all sections.

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
export const EASE_SMOOTH = [0.25, 0.1, 0.25, 1];
export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 };
export const SPRING_GENTLE = { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 };

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.55,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: (stagger = 0.06) => ({
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.04,
    },
  }),
};

export const imageClipReveal = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};
