import { useRef } from 'react';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/motionVariants';
import { useReliableInView } from '../hooks/useReliableInView';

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
  const sectionRef = useRef(null);
  const isVisible = useReliableInView(sectionRef);
  const Component = motion[as] || motion.section;

  return (
    <Component
      ref={sectionRef}
      id={id}
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
    >
      {children}
    </Component>
  );
}
