import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, ArrowUpRight } from 'lucide-react';
import { scrollToTarget } from '../hooks/useLenis';
import { EASE_EDITORIAL } from '../utils/motionVariants';

const OVERLAY_LINKS = [
  { label: 'HOME', href: '#top' },
  { label: 'ABOUT', href: '#about' },
  { label: 'TECH STACK', href: '#tech-stack' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
];

const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/Ramees-c' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ramees-c' },
  { name: 'WhatsApp', href: 'https://wa.me/918086842985' },
  { name: 'Email', href: 'mailto:rameesc985@gmail.com' },
];

export default function MobileMenu({ isOpen, onClose }) {
  const pendingTargetRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      if (pendingTargetRef.current) {
        const target = pendingTargetRef.current;
        pendingTargetRef.current = null;
        scrollToTarget(target);
      }
    };
  }, [isOpen]);

  const handleLinkClick = (href) => {
    pendingTargetRef.current = href;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full Screen Navigation"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 bg-[#101010] text-white flex flex-col overflow-hidden"
        >
          {/* Top Bar */}
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between border-b border-white/10 shrink-0">
            <span className="text-lg sm:text-xl font-bold tracking-tight">
              Ramees
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 hover:border-[#F4511E] hover:bg-[#F4511E] active:border-[#F4511E] active:bg-[#F4511E] transition-colors duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Menu Body */}
          <div
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col"
          >
            {/* Main Content Grid */}
            <div className="mobile-menu-grid max-w-[1440px] w-full mx-auto my-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 md:gap-8 lg:gap-12">
              {/* Left Column: Giant Nav Links */}
              <nav className="md:col-span-7 flex flex-col">
                {OVERLAY_LINKS.map((item, index) => (
                  <motion.button
                    key={item.label}
                    type="button"
                    onClick={() => handleLinkClick(item.href)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.14 + index * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="mobile-menu-item group flex items-center justify-between border-b border-white/10 text-left cursor-pointer"
                  >
                    <span className="mobile-menu-label leading-[1.08] font-extrabold tracking-tight uppercase transition-all duration-300 group-hover:text-[#F4511E] group-hover:translate-x-2 sm:group-hover:translate-x-3 group-active:text-[#F4511E] group-active:translate-x-2 sm:group-active:translate-x-3">
                      {item.label}
                    </span>
                    <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-white/40 shrink-0 transition-all duration-300 group-hover:text-[#F4511E] group-hover:rotate-90 group-active:text-[#F4511E] group-active:rotate-90" />
                  </motion.button>
                ))}
              </nav>

              {/* Right Column: Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE_EDITORIAL }}
                className="md:col-span-5 md:pl-8 lg:pl-12 md:border-l border-white/10 flex flex-col justify-between gap-4 sm:gap-6 md:gap-7"
              >
                <div className="space-y-3 sm:space-y-4 md:space-y-6">
                  <div>
                    <p className="text-[11px] sm:text-xs uppercase tracking-widest text-white/45 mb-1 sm:mb-1.5">
                      Contact Phone
                    </p>
                    <a
                      href="tel:+918086842985"
                      className="text-base sm:text-lg lg:text-2xl font-semibold hover:text-[#F4511E] active:text-[#F4511E] transition-colors whitespace-nowrap"
                    >
                      +91 8086842985
                    </a>
                  </div>

                  <div>
                    <p className="text-[11px] sm:text-xs uppercase tracking-widest text-white/45 mb-1 sm:mb-1.5">
                      Contact Mail
                    </p>
                    <a
                      href="mailto:rameesc985@gmail.com"
                      className="text-base sm:text-lg lg:text-2xl font-semibold hover:text-[#F4511E] active:text-[#F4511E] transition-colors break-all"
                    >
                      rameesc985@gmail.com
                    </a>
                  </div>

                  <div>
                    <p className="text-[11px] sm:text-xs uppercase tracking-widest text-white/45 mb-1 sm:mb-1.5">
                      Location
                    </p>
                    <p className="text-sm sm:text-base lg:text-lg font-medium text-white/85">
                      Kannur, Kerala, India
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 sm:pt-5 border-t border-white/10 flex flex-wrap gap-x-3.5 sm:gap-x-5 gap-y-2">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-sm font-medium text-white/70 hover:text-[#F4511E] active:text-[#F4511E] transition-colors"
                    >
                      {social.name}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
