import { motion } from 'motion/react';
import { fadeUp, VIEWPORT_ONCE } from '../utils/motionVariants';

/**
 * Reusable section reveal wrapper for consistent scroll-triggered entrances.
 */
export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  id,
  as = 'section',
}) {
  const Component = motion[as] || motion.section;

  return (
    <Component
      id={id}
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {children}
    </Component>
  );
}
