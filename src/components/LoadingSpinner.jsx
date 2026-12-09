import { AnimatePresence, motion } from 'motion/react';
import { EASE_EDITORIAL } from '../utils/motionVariants';

/**
 * Small, crisp editorial loading spinner.
 */
export function Spinner({ className = 'w-7 h-7', label = 'Loading' }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <svg
        className="w-full h-full animate-spin"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9.5"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="2.5"
        />
        <path
          d="M12 2.5A9.5 9.5 0 0 1 21.5 12"
          stroke="#F4511E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

/**
 * Minimal initial page-load overlay with a small centered spinner.
 */
export default function LoadingSpinner({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-[60] bg-white flex items-center justify-center pointer-events-auto"
        >
          <Spinner className="w-8 h-8 text-[#101010]" label="Loading portfolio" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
