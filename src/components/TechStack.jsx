import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import AnimatedText from './AnimatedText';
import { EASE_EDITORIAL, fadeUp } from '../utils/motionVariants';
import { useReliableInView } from '../hooks/useReliableInView';
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaPhp,
  FaLaravel,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaFigma,
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiDjango,
  SiFastapi,
  SiMysql,
  SiPostgresql,
  SiSqlite,
} from 'react-icons/si';

const TECH_CATEGORIES = [
  {
    title: 'Frontend & UI',
    skills: [
      { name: 'React.js', icon: FaReact, brandColor: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, brandColor: '#101010' },
      { name: 'TypeScript', icon: SiTypescript, brandColor: '#3178C6' },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, brandColor: '#EAB308' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, brandColor: '#06B6D4' },
      { name: 'Bootstrap', icon: FaBootstrap, brandColor: '#7952B3' },
      { name: 'Figma', icon: FaFigma, brandColor: '#F24E1E' },
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      { name: 'Python', icon: FaPython, brandColor: '#3776AB' },
      { name: 'Django / DRF', icon: SiDjango, brandColor: '#092E20' },
      { name: 'FastAPI', icon: SiFastapi, brandColor: '#009688' },
      { name: 'PHP', icon: FaPhp, brandColor: '#777BB4' },
      { name: 'Laravel', icon: FaLaravel, brandColor: '#FF2D20' },
      { name: 'Node.js', icon: FaNodeJs, brandColor: '#339933' },
      { name: 'REST APIs', icon: null, badge: 'REST' },
    ],
  },
  {
    title: 'Databases & Tools',
    skills: [
      { name: 'MySQL', icon: SiMysql, brandColor: '#4479A1' },
      { name: 'PostgreSQL', icon: SiPostgresql, brandColor: '#4169E1' },
      { name: 'SQLite', icon: SiSqlite, brandColor: '#003B57' },
      { name: 'Git', icon: FaGitAlt, brandColor: '#F05032' },
      { name: 'GitHub', icon: FaGithub, brandColor: '#101010' },
      { name: 'AI & Copilot', icon: null, badge: 'AI' },
    ],
  },
];

export default function TechStack() {
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const isHeaderVisible = useReliableInView(headerRef);
  const isGridVisible = useReliableInView(gridRef);
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section id="tech-stack" className="bg-white py-14 sm:py-20 md:py-28 border-t border-[#E6E6E6]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Eyebrow Pill */}
        <motion.div
          ref={headerRef}
          variants={fadeUp}
          initial="hidden"
          animate={isHeaderVisible ? 'visible' : 'hidden'}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F7F7] border border-[#E6E6E6] mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E]" />
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#101010]">
            TECHNOLOGIES & TOOLS
          </span>
        </motion.div>

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12 md:mb-16">
          <AnimatedText
            text="CORE TECH STACK"
            as="h2"
            mutedWords={['STACK']}
            mutedClassName="text-[#8A8A8A]"
            className="text-[clamp(2rem,8vw,3.75rem)] font-extrabold uppercase editorial-heading text-[#101010]"
          />
          <motion.p
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            animate={isHeaderVisible ? 'visible' : 'hidden'}
            className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[#666666] max-w-sm leading-relaxed"
          >
            PROVEN TECHNOLOGIES I USE TO ARCHITECT FAST, SCALABLE, AND RESPONSIVE FULL-STACK SOLUTIONS.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
        >
          {TECH_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              variants={fadeUp}
              custom={0.08 * (catIdx + 1)}
              initial="hidden"
              animate={isGridVisible ? 'visible' : 'hidden'}
              className={`bg-[#F7F7F7] border border-[#E6E6E6] rounded-md p-5 sm:p-6 lg:p-7 flex flex-col justify-between ${
                catIdx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E6E6E6] mb-5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#101010]">
                    {category.title}
                  </h3>
                  <span className="text-[11px] font-bold text-[#F4511E]">
                    0{catIdx + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {category.skills.map((skill, skillIdx) => {
                    const Icon = skill.icon;
                    const isSelected = activeSkill === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        data-active={isSelected ? 'true' : undefined}
                        onClick={() =>
                          setActiveSkill((prev) =>
                            prev === skill.name ? null : skill.name
                          )
                        }
                        initial={{ opacity: 0, y: 10 }}
                        animate={
                          isGridVisible
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 10 }
                        }
                        transition={{
                          duration: 0.4,
                          delay: 0.05 * catIdx + 0.03 * skillIdx,
                          ease: EASE_EDITORIAL,
                        }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`group inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-white border rounded-sm text-xs font-semibold text-[#222222] transition-colors duration-200 shadow-2xs cursor-pointer ${
                          isSelected
                            ? 'border-[#F4511E]'
                            : 'border-[#E6E6E6] hover:border-[#F4511E] active:border-[#F4511E]'
                        }`}
                      >
                        {Icon ? (
                          <Icon
                            style={{ '--skill-color': skill.brandColor || '#F4511E' }}
                            className="tech-skill-icon w-4 h-4 transition-colors duration-200"
                          />
                        ) : (
                          <span className="px-1.5 py-0.5 rounded-xs bg-[#101010] text-white text-[9px] font-bold">
                            {skill.badge}
                          </span>
                        )}
                        <span>{skill.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
