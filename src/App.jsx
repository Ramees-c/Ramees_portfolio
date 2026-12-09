import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { useLenis } from './hooks/useLenis';
import LoadingSpinner from './components/LoadingSpinner';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import Experience from './components/Experience';
import TechStack from './components/TechStack';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

export default function App() {
  useLenis();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let settled = false;
    let delayTimer;
    const minDelay = 400;
    const startTime = Date.now();

    const finishLoading = () => {
      if (settled) return;
      settled = true;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDelay - elapsed);
      delayTimer = window.setTimeout(() => setIsLoading(false), remaining);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', finishLoading, { once: true });
    }

    const fallbackTimer = window.setTimeout(finishLoading, 1500);

    return () => {
      window.removeEventListener('load', finishLoading);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(delayTimer);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingSpinner isLoading={isLoading} />
      <div className="min-h-screen bg-white text-[#101010]">
        <Navbar
          onOpenMenu={() => setIsMenuOpen(true)}
          isMenuOpen={isMenuOpen}
          ready={!isLoading}
        />

        <MobileMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
        />

        <main>
          <Hero ready={!isLoading} />
          <Experience />
          <TechStack />
          <Services />
          <Projects />
          <Process />
          <ContactCTA />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
