import { useRef } from 'react';
import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../utils/motionVariants';
import { useReliableInView } from '../hooks/useReliableInView';

/**
 * Editorial masked word-by-word reveal for oversized headings and statements.
 */
export default function AnimatedText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  mutedWords = [],
  mutedClassName = 'text-[#888888]',
  immediate = false,
  ready = true,
}) {
  const containerRef = useRef(null);
  const isInView = useReliableInView(containerRef, { disabled: immediate });
  const shouldReveal = immediate ? ready : isInView;

  const Component = motion[as] || motion.h2;
  const words = text.split(' ');
  const mutedSet = new Set(mutedWords.map((w) => w.toLowerCase()));

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { y: '105%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.62,
        ease: EASE_EDITORIAL,
      },
    },
  };

  return (
    <Component
      ref={containerRef}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={shouldReveal ? 'visible' : 'hidden'}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
        const isMuted = mutedSet.has(cleanWord);
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.22em] last:mr-0 max-w-full"
          >
            <motion.span
              variants={wordVariants}
              className={`inline-block ${isMuted ? mutedClassName : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}
