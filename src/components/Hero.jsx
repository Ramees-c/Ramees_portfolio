import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import heroPortrait from "../assets/images/hero-portrait.png";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "../utils/motionVariants";
import { scrollToTarget } from "../hooks/useLenis";
import { useIsDesktop } from "../hooks/useIsDesktop";

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion();
  const enableParallax = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const bgTextY = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const portraitY = useTransform(smoothProgress, [0, 1], ["0%", "9%"]);

  return (
    <section id="hero" ref={heroRef} className="relative overflow-hidden">
      {/* Vibrant Orange Editorial Hero Canvas */}
      <div className="hero-canvas relative bg-[#F4511E] bg-linear-to-br/srgb from-[#FF5E2B] via-[#F4511E] to-[#DC3C0B] text-white pt-20 pb-6 sm:pt-24 sm:pb-10 md:pt-28 md:pb-14 flex flex-col justify-between">
        {/* Subtle Architectural Column Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 px-4 sm:px-8 lg:px-12"
        >
          <div className="border-r border-white/10 h-full" />
          <div className="border-r border-white/10 h-full hidden md:block" />
          <div className="border-r border-white/10 h-full hidden md:block" />
          <div className="h-full" />
        </div>

        {/* Oversized Decorative Background Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-16 md:top-[72px] bottom-0 z-0"
        >
          <div className="absolute inset-x-0 top-[48%] lg:top-[42%] -translate-y-1/2">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
              <div className="@container w-full">
                <motion.div
                  style={enableParallax ? { y: bgTextY } : undefined}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={
                    ready
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 1.04 }
                  }
                  transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
                  className="flex justify-center"
                >
                  <span className="hero-bg-wordmark font-extrabold uppercase tracking-[0.04em] -mr-[0.04em] leading-none text-white/[0.14] whitespace-nowrap">
                    RAMEES
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Central Portrait Image (Anchored to Bottom Across All Screens) */}
        <motion.div
          style={enableParallax ? { y: portraitY } : undefined}
          className="absolute inset-x-0 bottom-0 mx-auto w-[88%] max-w-[380px] sm:w-[74%] sm:max-w-[410px] md:w-[46%] md:max-w-[400px] lg:w-[42%] lg:max-w-[480px] xl:max-w-[510px] z-10 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={
              ready
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 36, scale: 0.97 }
            }
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_EDITORIAL }}
            className="hero-portrait-frame relative aspect-[5/6] w-full overflow-hidden"
          >
            <img
              src={heroPortrait}
              alt="Ramees C — Full Stack Developer portrait"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top md:drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>

        {/* Mobile Bottom Scrim for Headline & CTA Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-linear-to-t/srgb from-[#C93306]/90 via-[#E84514]/55 to-transparent z-[15] md:hidden"
        />

        {/* Foreground Content Grid */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between">
          {/* Upper Row: Intro Copy + Floating Project Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start pt-2 sm:pt-4 md:pt-8 lg:pt-12">
            {/* Left Intro Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_EDITORIAL }}
              className="md:col-span-5 lg:col-span-4 space-y-3.5 sm:space-y-5"
            >
              <p className="text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] leading-relaxed text-white/95 max-w-[260px] sm:max-w-[290px]">
                FULL STACK DEVELOPER BUILDING SCALABLE, RESPONSIVE, AND
                USER-FRIENDLY WEBSITES AND WEB APPLICATIONS.
              </p>

              {/* Social & Contact Icons */}
              <div className="flex items-center gap-2.5 sm:gap-3 pt-0.5 sm:pt-1">
                {[
                  {
                    Icon: FaGithub,
                    label: "GitHub",
                    href: "https://github.com/Ramees-c",
                  },
                  {
                    Icon: FaLinkedinIn,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/ramees-c",
                  },
                  {
                    Icon: Mail,
                    label: "Email",
                    href: "mailto:rameesc985@gmail.com",
                  },
                  {
                    Icon: FaWhatsapp,
                    label: "WhatsApp",
                    href: "https://wa.me/918086842985",
                  },
                ].map(({ Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={label}
                    whileHover={{ y: -2, scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    transition={SPRING_SNAPPY}
                    className="w-8 h-8 rounded-full border border-white/25 bg-white/15 md:bg-white/10 md:backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-[#F4511E] active:bg-white active:text-[#F4511E] transition-colors duration-200"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: Oversized Headline + Dark "Let's Talk" Floating Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 md:gap-6 items-end pt-8 md:pt-16 lg:pt-24">
            {/* Oversized Foreground Headline */}
            <div className="md:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{
                  duration: 0.55,
                  delay: 0.22,
                  ease: EASE_EDITORIAL,
                }}
                className="block text-[11px] sm:text-xs md:text-sm font-semibold tracking-wider text-white/95 mb-1 [text-shadow:0_1px_2px_rgba(0,0,0,0.18)]"
              >
                KANNUR, KERALA · ©2026
              </motion.span>
              <div className="overflow-hidden pb-1 -mb-1">
                <motion.h1
                  initial={{ y: "105%" }}
                  animate={ready ? { y: "0%" } : { y: "105%" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.16,
                    ease: EASE_EDITORIAL,
                  }}
                  className="text-[clamp(2.5rem,12.5vw,4.5rem)] md:text-[clamp(3.25rem,7.2vw,7.25rem)] font-black uppercase editorial-heading text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.18)]"
                >
                  RAMEES C
                </motion.h1>
              </div>
            </div>

            {/* Dark Floating "Let's Talk" CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.34, ease: EASE_EDITORIAL }}
              className="md:col-span-5 flex md:justify-end"
            >
              <motion.button
                type="button"
                onClick={() => scrollToTarget("#contact")}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_SNAPPY}
                className="group w-full sm:max-w-[320px] md:max-w-[290px] lg:max-w-[320px] bg-[#101010] text-white p-2.5 sm:p-3 rounded-md shadow-2xl flex items-center justify-between gap-3 sm:gap-4 hover:bg-[#1a1a1a] active:bg-[#1a1a1a] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 text-left min-w-0">
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-sm overflow-hidden shrink-0 bg-[#F4511E]">
                    <img
                      src={heroPortrait}
                      alt="Ramees C avatar"
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] text-white/60 font-medium">
                      Let&apos;s Talk
                    </p>
                    <p className="text-sm font-bold text-white leading-tight mt-0.5 truncate">
                      Ramees C
                    </p>
                    <p className="text-[11px] text-white/65 truncate">
                      Full Stack Developer
                    </p>
                  </div>
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-white text-[#101010] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:bg-[#F4511E] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:bg-[#F4511E] group-active:text-white group-active:translate-x-0.5 group-active:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
