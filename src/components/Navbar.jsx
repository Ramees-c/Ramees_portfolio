import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { scrollToTarget } from '../hooks/useLenis';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../utils/motionVariants';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Tech Stack', href: '#tech-stack', id: 'tech-stack' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenMenu, isMenuOpen, ready = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sectionIds = ['hero', 'about', 'tech-stack', 'services', 'projects', 'contact'];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id === 'projects' ? 'services' : id);
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/[0.97] md:bg-white/95 md:backdrop-blur-md text-[#101010] border-b border-[#E6E6E6]'
          : 'bg-transparent text-white border-b border-white/15'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#top')}
          className="text-lg sm:text-xl font-bold tracking-tight flex items-center gap-0.5 focus:outline-none"
        >
          <span>Ramees</span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-12 xl:gap-14"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative text-[13px] font-medium tracking-wide transition-colors duration-200 py-1 ${
                  isActive
                    ? scrolled
                      ? 'text-[#F4511E]'
                      : 'text-white'
                    : scrolled
                      ? 'text-[#101010]/75 hover:text-[#F4511E] active:text-[#F4511E]'
                      : 'text-white/80 hover:text-white active:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                      scrolled ? 'bg-[#F4511E]' : 'bg-white'
                    }`}
                    transition={SPRING_SNAPPY}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Animated Menu Trigger */}
        <motion.button
          type="button"
          onClick={onOpenMenu}
          whileTap={{ scale: 0.92 }}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          className="group relative w-10 h-10 flex flex-col items-end justify-center gap-1.5 cursor-pointer focus:outline-none"
        >
          <span
            className={`block h-[2px] w-7 transition-all duration-300 group-hover:w-8 group-active:w-8 ${
              scrolled ? 'bg-[#101010]' : 'bg-white'
            }`}
          />
          <span
            className={`block h-[2px] w-5 transition-all duration-300 group-hover:w-8 group-active:w-8 ${
              scrolled ? 'bg-[#101010]' : 'bg-white'
            }`}
          />
        </motion.button>
      </div>

      {/* Subtle Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`h-[2px] w-full origin-left transition-opacity duration-300 ${
          scrolled ? 'opacity-100 bg-[#F4511E]' : 'opacity-0 bg-white'
        }`}
      />
    </motion.header>
  );
}
