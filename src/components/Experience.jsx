import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Layers, ShieldCheck, Cpu, Code2 } from "lucide-react";
import aboutPortrait from "../assets/images/about-portrait.jpg";
import AnimatedText from "./AnimatedText";
import { VIEWPORT_ONCE, SPRING_SNAPPY, fadeUp } from "../utils/motionVariants";

const CORE_PILLARS = [
  {
    icon: Code2,
    title: "Modern Frontend Architecture",
    desc: "Crafting responsive, accessible component ecosystems using React.js, Next.js, and Tailwind CSS with smooth interactions.",
  },
  {
    icon: Layers,
    title: "Robust Backend & REST APIs",
    desc: "Engineering structured MVC logic, authentication flows, and relational databases with Python Django and PHP Laravel.",
  },
  {
    icon: ShieldCheck,
    title: "Design-to-Code Precision",
    desc: "Transforming Figma prototypes into pixel-perfect web interfaces with strict visual consistency and cross-browser reliability.",
  },
  {
    icon: Cpu,
    title: "Performance & Optimization",
    desc: "Ensuring fast load times through code splitting, lazy loading, SEO-friendly architecture, and clean maintainable codebases.",
  },
];

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const portraitRef = useRef(null);
  const isPortraitInView = useInView(portraitRef, {
    once: true,
    amount: "some",
  });
  const [fallbackRevealed, setFallbackRevealed] = useState(false);

  // Fallback for mobile browsers/webviews if programmatic scroll skips IntersectionObserver
  useEffect(() => {
    if (prefersReducedMotion || isPortraitInView || fallbackRevealed)
      return undefined;

    const checkVisibility = () => {
      const el = portraitRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setFallbackRevealed(true);
      }
    };

    const timer = window.setTimeout(checkVisibility, 250);
    window.addEventListener("scroll", checkVisibility, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkVisibility);
    };
  }, [prefersReducedMotion, isPortraitInView, fallbackRevealed]);

  const isPortraitRevealed =
    Boolean(prefersReducedMotion) || isPortraitInView || fallbackRevealed;

  return (
    <section
      id="about"
      className="bg-[#F7F7F7] py-14 sm:py-20 md:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Eyebrow Pill */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E6E6E6] mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E]" />
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#101010]">
            ABOUT ME
          </span>
        </motion.div>

        {/* Bold Two-Tone Editorial Heading */}
        <AnimatedText
          text="MY IMPACT THROUGH FULL STACK ENGINEERING"
          as="h2"
          mutedWords={["FULL", "STACK", "ENGINEERING"]}
          mutedClassName="text-[#8A8A8A]"
          className="text-[clamp(1.85rem,7.5vw,4.25rem)] font-extrabold uppercase editorial-heading text-[#101010] max-w-4xl"
        />

        {/* Editorial Asymmetric Grid */}
        <div className="mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left Portrait with Architectural Corner Crop Marks */}
          <div className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none lg:mx-0">
            <div className="relative p-3 sm:p-4">
              <span className="absolute top-0 left-0 text-xs text-[#777777] select-none">
                +
              </span>
              <span className="absolute top-0 right-0 text-xs text-[#777777] select-none">
                +
              </span>
              <span className="absolute bottom-0 left-0 text-xs text-[#777777] select-none">
                +
              </span>
              <span className="absolute bottom-0 right-0 text-xs text-[#777777] select-none">
                +
              </span>

              <div
                ref={portraitRef}
                className="about-portrait-frame relative aspect-[5/6] w-full overflow-hidden rounded-sm bg-[#101010]"
              >
                <motion.div
                  initial={false}
                  animate={isPortraitRevealed ? { scale: 1 } : { scale: 1.08 }}
                  transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={aboutPortrait}
                    alt="Ramees C — Full Stack Developer editorial studio portrait"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </motion.div>

                {/* Top-to-Bottom Curtain Overlay (GPU transform avoids IntersectionObserver clip-path blocking) */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ y: "0%" }}
                    animate={isPortraitRevealed ? { y: "100%" } : { y: "0%" }}
                    transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute inset-0 z-10 bg-[#101010] will-change-transform"
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={
                        isPortraitRevealed
                          ? { opacity: [0, 0.95, 0.95, 0] }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: 1.45,
                        times: [0, 0.08, 0.82, 1],
                        ease: "linear",
                      }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F4511E] to-transparent"
                    />
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Center Rotating Starburst Graphic */}
          <div className="hidden lg:flex lg:col-span-1 justify-center pt-8">
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              viewBox="0 0 64 64"
              className="w-12 h-12 text-[#CFCFCF]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <line x1="32" y1="6" x2="32" y2="58" />
              <line x1="6" y1="32" x2="58" y2="32" />
              <line x1="13" y1="13" x2="51" y2="51" />
              <line x1="51" y1="13" x2="13" y2="51" />
            </motion.svg>
          </div>

          {/* Right Bio & Deep Content */}
          <div className="lg:col-span-6 flex flex-col justify-start gap-8">
            <motion.div
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="space-y-4"
            >
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-[#101010] leading-snug">
                FULL STACK DEVELOPER CRAFTING SCALABLE, INTUITIVE, AND
                HIGH-PERFORMANCE DIGITAL PRODUCTS.
              </h3>
              <p className="text-sm sm:text-[15px] text-[#555555] leading-relaxed">
                I build end-to-end websites and web applications with a strong
                foundation in modern frontend development and robust backend
                solutions. My development philosophy focuses on writing clean,
                modular, and maintainable code that bridges design vision and
                technical execution.
              </p>
            </motion.div>

            {/* Core Capability Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {CORE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    variants={fadeUp}
                    custom={0.08 * (idx + 1)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    whileHover={{ y: -4 }}
                    transition={SPRING_SNAPPY}
                    className="group p-4 bg-white border border-[#E6E6E6] rounded-sm hover:border-[#F4511E]/60 hover:shadow-md transition-all duration-200"
                  >
                    <div className="w-8 h-8 rounded-xs bg-[#F4511E]/10 text-[#F4511E] group-hover:bg-[#F4511E] group-hover:text-white flex items-center justify-center mb-3 transition-colors duration-200">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#101010] mb-1.5">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-[#666666] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
