import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { scrollToTarget } from "../hooks/useLenis";
import { SPRING_SNAPPY, fadeUp } from "../utils/motionVariants";
import { useReliableInView } from "../hooks/useReliableInView";

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About Me", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_ITEMS = [
  { label: "WhatsApp", href: "https://wa.me/918086842985" },
  { label: "GitHub", href: "https://github.com/Ramees-c" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ramees-c" },
  { label: "Email", href: "mailto:rameesc985@gmail.com" },
];

export default function Footer() {
  const wordmarkRef = useRef(null);
  const isWordmarkVisible = useReliableInView(wordmarkRef);

  return (
    <footer className="bg-[#F7F7F7] text-[#101010] border-t border-[#E6E6E6] pt-14 sm:pt-16 md:pt-20 pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Row: Bio + Direct Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pb-10 sm:pb-14 border-b border-[#E6E6E6] items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-md">
              Full Stack Developer building scalable, responsive, and
              user-friendly websites and web applications.
            </p>
            <p className="text-xs text-[#777777]">
              Languages: English · Malayalam · Hindi
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end space-y-1">
            <a
              href="tel:+918086842985"
              className="text-xs text-[#777777] hover:text-[#F4511E] active:text-[#F4511E] transition-colors"
            >
              +91 8086842985
            </a>
            <a
              href="mailto:rameesc985@gmail.com"
              className="inline-block text-lg sm:text-xl font-bold text-[#101010] hover:text-[#F4511E] active:text-[#F4511E] transition-colors break-all sm:break-normal"
            >
              rameesc985@gmail.com
            </a>
          </div>
        </div>

        {/* Middle Row: Links + Oversized Brand Wordmark */}
        <div className="py-10 sm:py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-end">
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#888888] mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget(item.href);
                      }}
                      className="text-xs sm:text-sm font-medium text-[#101010] hover:text-[#F4511E] active:text-[#F4511E] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#888888] mb-4">
                Connect
              </p>
              <ul className="space-y-2.5">
                {SOCIAL_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http") ? "noreferrer" : undefined
                      }
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#101010] hover:text-[#F4511E] active:text-[#F4511E] transition-colors"
                    >
                      {item.label}
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#777777]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 flex lg:justify-end">
            <motion.span
              ref={wordmarkRef}
              variants={fadeUp}
              initial="hidden"
              animate={isWordmarkVisible ? "visible" : "hidden"}
              className="text-[clamp(3.25rem,14vw,6.25rem)] lg:text-[clamp(5.25rem,7.5vw,7.5rem)] font-black tracking-[-0.05em] leading-none text-[#101010] select-none"
            >
              Ramees
            </motion.span>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 border-t border-[#E6E6E6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#777777]">
          <p>© {new Date().getFullYear()} Ramees C. All rights reserved.</p>

          <motion.button
            type="button"
            onClick={() => scrollToTarget("#top")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="group inline-flex items-center gap-2 font-semibold text-[#101010] hover:text-[#F4511E] active:text-[#F4511E] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <span className="w-7 h-7 rounded-full border border-[#E6E6E6] bg-white group-hover:border-[#F4511E] group-hover:bg-[#F4511E] group-hover:text-white group-active:border-[#F4511E] group-active:bg-[#F4511E] group-active:text-white flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
