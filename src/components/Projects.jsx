import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { projectsData } from '../data/projects';
import {
  EASE_EDITORIAL,
  SPRING_GENTLE,
  fadeUp,
  imageClipReveal,
} from '../utils/motionVariants';
import { useReliableInView } from '../hooks/useReliableInView';

function ProjectCard({ project, delay = 0, onSelect }) {
  const cardRef = useRef(null);
  const isVisible = useReliableInView(cardRef);

  return (
    <motion.article
      ref={cardRef}
      variants={imageClipReveal}
      custom={delay}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      whileHover={{ y: -6, transition: SPRING_GENTLE }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onSelect(project)}
      className="group cursor-pointer bg-white p-2.5 sm:p-3 rounded-sm border border-[#E6E6E6]/80 shadow-2xs hover:shadow-xl active:shadow-xl hover:border-[#F4511E]/40 active:border-[#F4511E]/40 transition-shadow duration-300 flex flex-col h-full w-full"
    >
      <div className="relative w-full overflow-hidden rounded-xs bg-[#F4511E]/10">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
        />

        {/* Subtle Hover Pill */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-1.5 lg:group-hover:translate-y-0 transition-all duration-300">
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F4511E] text-white flex items-center justify-center shadow-lg">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Editorial Footer Bar */}
      <div className="pt-3 pb-1 px-1 flex items-center justify-between bg-white mt-auto">
        <div className="flex items-center gap-2 min-w-0 pr-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E] shrink-0" />
          <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide text-[#101010] group-hover:text-[#F4511E] group-active:text-[#F4511E] transition-colors truncate">
            {project.name}
          </h3>
        </div>
        <span className="text-[11px] sm:text-xs font-medium text-[#777777] shrink-0">
          {project.category}
        </span>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const eyebrowRef = useRef(null);
  const isEyebrowVisible = useReliableInView(eyebrowRef);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-[#F7F7F7] py-14 sm:py-20 md:py-28 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12 md:mb-16">
          <motion.div
            ref={eyebrowRef}
            variants={fadeUp}
            initial="hidden"
            animate={isEyebrowVisible ? 'visible' : 'hidden'}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E6E6E6] mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E]" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#101010]">
              PORTFOLIO
            </span>
          </motion.div>

          <div className="flex flex-col">
            <AnimatedText
              text="MY"
              as="h2"
              className="text-[clamp(2.2rem,9vw,3.75rem)] font-extrabold uppercase editorial-heading text-[#101010]"
            />
            <AnimatedText
              text="PROJECTS."
              as="h2"
              delay={0.08}
              className="text-[clamp(2.2rem,9vw,3.75rem)] font-extrabold uppercase editorial-heading text-[#8A8A8A]"
            />
          </div>
        </div>

        {/* Uniform Grid - Two Projects Per Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={index * 0.08}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Quick Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#101010]/90 md:bg-[#101010]/80 md:backdrop-blur-sm flex items-center justify-center p-3 pt-16 sm:p-6 overflow-y-auto"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProject(null);
              }}
              aria-label="Close project preview"
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 rounded-full bg-[#101010]/85 border border-white/20 text-white shadow-lg flex items-center justify-center hover:bg-[#F4511E] hover:border-[#F4511E] active:bg-[#F4511E] active:border-[#F4511E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.name}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="project-modal-panel bg-white rounded-md max-w-2xl w-full overflow-y-auto shadow-2xl my-auto"
            >
              <div className="relative bg-[#F4511E]/10 shrink-0 flex items-center justify-center">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  decoding="async"
                  className="project-modal-media w-auto h-auto max-w-full block mx-auto"
                />
              </div>
              <div className="p-5 sm:p-8 space-y-3.5 sm:space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#F4511E]">
                  {selectedProject.category} · {selectedProject.role}
                </div>
                <h3 className="text-xl sm:text-3xl font-extrabold uppercase text-[#101010]">
                  {selectedProject.name}
                </h3>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  {selectedProject.summary}
                </p>
                {selectedProject.tech && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-medium bg-[#F7F7F7] text-[#333333] rounded-xs border border-[#E6E6E6]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
