import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Compass, LayoutGrid, Server, Rocket } from "lucide-react";
import AnimatedText from "./AnimatedText";
import {
  EASE_EDITORIAL,
  SPRING_GENTLE,
  fadeUp,
} from "../utils/motionVariants";
import { useReliableInView } from "../hooks/useReliableInView";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "REQUIREMENTS & SCHEMA",
    description:
      "Gathering client requirements and designing clean, scalable application structures with efficient database management.",
    Icon: Compass,
  },
  {
    step: "02",
    title: "FIGMA TO REACT UI",
    description:
      "Converting wireframes and Figma designs into reusable, modular React & Tailwind components with responsive precision.",
    Icon: LayoutGrid,
  },
  {
    step: "03",
    title: "API & ADMIN LOGIC",
    description:
      "Developing RESTful APIs with Django REST Framework or PHP Laravel, JWT authentication, payment gateways, and custom admin panels.",
    Icon: Server,
  },
  {
    step: "04",
    title: "OPTIMIZE & DEPLOY",
    description:
      "Ensuring cross-browser compatibility, WCAG accessibility, SEO meta optimization, lazy loading, and ongoing maintenance.",
    Icon: Rocket,
  },
];

export default function Process() {
  const eyebrowRef = useRef(null);
  const gridRef = useRef(null);
  const isEyebrowVisible = useReliableInView(eyebrowRef);
  const isGridVisible = useReliableInView(gridRef);
  const [activeStep, setActiveStep] = useState(null);

  return (
    <section className="bg-[#101010] text-white py-14 sm:py-20 md:py-28 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-10 sm:mb-12 md:mb-16">
          <motion.div
            ref={eyebrowRef}
            variants={fadeUp}
            initial="hidden"
            animate={isEyebrowVisible ? "visible" : "hidden"}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E]" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-white/90">
              ENGINEERING WORKFLOW
            </span>
          </motion.div>

          <AnimatedText
            text="DEVELOPMENT PROCESS THAT WORKS"
            as="h2"
            mutedWords={["WORKS"]}
            mutedClassName="text-[#777777]"
            className="text-[clamp(1.85rem,7.5vw,3.75rem)] font-extrabold uppercase editorial-heading text-white"
          />
        </div>

        {/* 4 Dark Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {PROCESS_STEPS.map(({ step, title, description, Icon }, idx) => {
            const isSelected = activeStep === step;
            return (
              <motion.div
                key={step}
                onClick={() =>
                  setActiveStep((prev) => (prev === step ? null : step))
                }
                initial={{ opacity: 0, y: 28 }}
                animate={
                  isGridVisible
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 28 }
                }
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -6, transition: SPRING_GENTLE }}
                whileTap={{ scale: 0.985 }}
                className={`group bg-[#181818] border rounded-md p-5 sm:p-6 xl:p-7 min-h-[210px] sm:min-h-[250px] lg:min-h-[280px] flex flex-col justify-between transition-colors duration-300 cursor-pointer ${
                  isSelected
                    ? "border-[#F4511E]/70"
                    : "border-white/10 hover:border-[#F4511E]/70 active:border-[#F4511E]/70"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`w-11 h-11 rounded-sm flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? "bg-[#F4511E] text-white scale-105"
                        : "bg-[#F4511E]/15 text-[#F4511E] group-hover:bg-[#F4511E] group-hover:text-white group-hover:scale-105 group-active:bg-[#F4511E] group-active:text-white group-active:scale-105"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-3xl font-black tracking-tighter transition-colors ${
                      isSelected
                        ? "text-[#F4511E]/40"
                        : "text-white/15 group-hover:text-[#F4511E]/40 group-active:text-[#F4511E]/40"
                    }`}
                  >
                    {step}
                  </span>
                </div>

                <div className="pt-6 sm:pt-10 space-y-2.5">
                  <h3
                    className={`text-base xl:text-lg font-extrabold uppercase tracking-wide transition-colors ${
                      isSelected
                        ? "text-[#F4511E]"
                        : "text-white group-hover:text-[#F4511E] group-active:text-[#F4511E]"
                    }`}
                  >
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                    {description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
