import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import AnimatedText from './AnimatedText';
import { servicesData } from '../data/services';
import { EASE_EDITORIAL, fadeUp } from '../utils/motionVariants';
import { useReliableInView } from '../hooks/useReliableInView';

const CARD_THEMES = [
  {
    surface: 'bg-[#F7F7F7] text-[#101010] border-[#E2E2E2]',
    headerBorder: 'border-[#E2E2E2]',
    descText: 'text-[#555555]',
    tag: 'bg-white text-[#222222] border-[#E4E4E4]',
    imageWrap: 'bg-white border-[#E4E4E4]',
    dimOverlay: 'bg-[#101010]',
    shadow: 'shadow-[0_18px_50px_-15px_rgba(16,16,16,0.12)]',
  },
  {
    surface: 'bg-[#101010] text-white border-white/15',
    headerBorder: 'border-white/10',
    descText: 'text-white/70',
    tag: 'bg-white/[0.07] text-white/85 border-white/10',
    imageWrap: 'bg-[#181818] border-white/10',
    dimOverlay: 'bg-black',
    shadow: 'shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]',
  },
  {
    surface: 'bg-white text-[#101010] border-[#DFDFDF]',
    headerBorder: 'border-[#E8E8E8]',
    descText: 'text-[#555555]',
    tag: 'bg-[#F7F7F7] text-[#222222] border-[#E6E6E6]',
    imageWrap: 'bg-[#F7F7F7] border-[#E6E6E6]',
    dimOverlay: 'bg-[#101010]',
    shadow: 'shadow-[0_24px_60px_-15px_rgba(16,16,16,0.16)]',
  },
  {
    surface: 'bg-[#141414] text-white border-[#F4511E]/35',
    headerBorder: 'border-white/10',
    descText: 'text-white/75',
    tag: 'bg-white/[0.07] text-white/85 border-white/10',
    imageWrap: 'bg-[#1d1d1d] border-white/10',
    dimOverlay: 'bg-black',
    shadow: 'shadow-[0_28px_70px_-15px_rgba(16,16,16,0.5)]',
  },
];

function ServiceStackCard({
  service,
  index,
  total,
  stackProgress,
  isActive,
  onHoverStart,
  onHoverEnd,
  onTapToggle,
  prefersReducedMotion,
}) {
  const markerRef = useRef(null);
  const { scrollYProgress: rawEnterProgress } = useScroll({
    target: markerRef,
    offset: ['start 98%', 'start 28%'],
  });

  const smoothEnter = useSpring(rawEnterProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.6,
  });

  const enterY = useTransform(smoothEnter, [0, 1], [40, 0]);
  const enterScale = useTransform(smoothEnter, [0, 1], [0.975, 1]);
  const enterOpacity = useTransform(smoothEnter, [0, 1], [0.88, 1]);
  const imageScale = useTransform(smoothEnter, [0, 1], [1.08, 1]);

  const isLast = index === total - 1;
  const startCover = Math.min(index * 0.34, 0.95);
  const targetRecedeScale = 1 - (total - 1 - index) * 0.032;
  const targetDimOpacity = (total - 1 - index) * 0.14;

  const stackScale = useTransform(
    stackProgress,
    [startCover, 1],
    [1, targetRecedeScale]
  );
  const stackY = useTransform(
    stackProgress,
    [startCover, 1],
    [0, -(total - 1 - index) * 6]
  );
  const dimOpacity = useTransform(
    stackProgress,
    [startCover, 1],
    [0, targetDimOpacity]
  );

  const theme = CARD_THEMES[index % CARD_THEMES.length];

  return (
    <>
      {/* Non-sticky flow marker for smooth bidirectional arrival progress */}
      <div
        ref={markerRef}
        aria-hidden="true"
        className="h-px -mb-px pointer-events-none"
      />

      <div
        style={{
          '--stack-index': index,
          zIndex: index + 1,
        }}
        className={`sticky top-[calc(68px+var(--stack-index)*24px)] sm:top-[calc(76px+var(--stack-index)*32px)] md:top-[calc(84px+var(--stack-index)*40px)] ${
          isLast ? '' : 'service-stack-gap'
        }`}
      >
        <motion.div
          style={
            index > 0 && !prefersReducedMotion
              ? { y: enterY, scale: enterScale, opacity: enterOpacity }
              : undefined
          }
          className="will-change-transform"
        >
          <motion.article
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
            onClick={onTapToggle}
            style={
              !isLast && !prefersReducedMotion
                ? { scale: stackScale, y: stackY }
                : undefined
            }
            className={`group relative rounded-lg border overflow-hidden origin-top transition-shadow duration-300 will-change-transform ${theme.surface} ${theme.shadow}`}
          >
            {/* Subtle dimming veil as upper cards stack over this card */}
            {!isLast && !prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{ opacity: dimOpacity }}
                className={`pointer-events-none absolute inset-0 z-20 ${theme.dimOverlay}`}
              />
            )}

            {/* Stepped Header Strip (remains visible in stacked deck) */}
            <div
              className={`px-4 sm:px-6 md:px-8 h-9 sm:h-10 md:h-11 border-b flex items-center justify-between gap-4 ${theme.headerBorder}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-[#F4511E] shrink-0 transition-transform duration-300 ${
                    isActive ? 'scale-125' : ''
                  }`}
                />
                <span className="text-[11px] font-bold tracking-widest shrink-0">
                  {service.id}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider truncate opacity-75">
                  {service.title}
                </span>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest opacity-50 shrink-0">
                0{index + 1} / 0{total}
              </span>
            </div>

            {/* Card Content Grid */}
            <div className="p-4 sm:p-6 md:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 md:gap-8 lg:gap-10 items-center">
              {/* Left: Title, Description & Tags */}
              <div className="md:col-span-6 lg:col-span-6 space-y-3 sm:space-y-4">
                <h3
                  className={`text-lg sm:text-2xl lg:text-3xl font-extrabold uppercase tracking-tight leading-tight transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F4511E]'
                      : 'group-hover:text-[#F4511E] group-active:text-[#F4511E]'
                  }`}
                >
                  {service.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed max-w-lg ${theme.descText}`}>
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-medium rounded-sm border ${theme.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Editorial Image Frame */}
              <div className="md:col-span-6 lg:col-span-6">
                <div
                  className={`service-image-frame relative aspect-[16/9] md:aspect-[16/10] max-h-[175px] sm:max-h-[220px] md:max-h-[290px] lg:max-h-[340px] w-full overflow-hidden rounded-md border ${theme.imageWrap}`}
                >
                  <motion.div
                    style={
                      !prefersReducedMotion && index > 0
                        ? { scale: imageScale }
                        : undefined
                    }
                    className="absolute inset-0 w-full h-full will-change-transform"
                  >
                    <motion.img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      decoding="async"
                      animate={{ scale: isActive ? 1.05 : 1 }}
                      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </>
  );
}

export default function Services() {
  const [hoveredId, setHoveredId] = useState(null);
  const [tappedId, setTappedId] = useState(null);
  const headerRef = useRef(null);
  const stackRef = useRef(null);
  const isHeaderVisible = useReliableInView(headerRef);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start 12%', 'end 78%'],
  });

  const smoothStackProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.7,
  });

  return (
    <section
      id="services"
      className="bg-white py-14 sm:py-20 md:py-28 lg:py-32 border-t border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 md:mb-20"
        >
          <div className="max-w-3xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={isHeaderVisible ? 'visible' : 'hidden'}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F7F7] border border-[#E6E6E6] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E]" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#101010]">
                MY SERVICES
              </span>
            </motion.div>

            <AnimatedText
              text="POWERFUL DESIGN SERVICES FOR YOUR BRAND"
              as="h2"
              mutedWords={['SERVICES']}
              mutedClassName="text-[#8A8A8A]"
              className="text-[clamp(1.85rem,7.5vw,3.75rem)] font-extrabold uppercase editorial-heading text-[#101010]"
            />
          </div>

          <motion.p
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            animate={isHeaderVisible ? 'visible' : 'hidden'}
            className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[#666666] max-w-sm leading-relaxed"
          >
            CUSTOM WEB SOLUTIONS COVERING RESPONSIVE FRONTENDS, SCALABLE BACKEND APIS, AND DESIGN-TO-CODE EXECUTION.
          </motion.p>
        </div>

        {/* Sticky Layered Stacking Cards */}
        <div ref={stackRef} className="relative pb-12 sm:pb-20 md:pb-28">
          {servicesData.map((service, index) => (
            <ServiceStackCard
              key={service.id}
              service={service}
              index={index}
              total={servicesData.length}
              stackProgress={smoothStackProgress}
              isActive={hoveredId === service.id || tappedId === service.id}
              onHoverStart={() => setHoveredId(service.id)}
              onHoverEnd={() => setHoveredId(null)}
              onTapToggle={() =>
                setTappedId((prev) => (prev === service.id ? null : service.id))
              }
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
