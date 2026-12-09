import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import ctaAbstract from "../assets/images/cta-abstract.jpg";
import AnimatedText from "./AnimatedText";
import {
  EASE_EDITORIAL,
  SPRING_SNAPPY,
  fadeUp,
} from "../utils/motionVariants";
import { useReliableInView } from "../hooks/useReliableInView";

const WHATSAPP_NUMBER = "918086842985";

export default function ContactCTA() {
  const sectionRef = useRef(null);
  const isSectionVisible = useReliableInView(sectionRef);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submittedUrl, setSubmittedUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    if (!name || !email) return;

    const text = [
      "Hi Ramees, I'm reaching out from your portfolio.",
      `Name: ${name}`,
      `Email: ${email}`,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSubmittedUrl(whatsappUrl);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-white py-10 sm:py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div
          ref={sectionRef}
          className="relative rounded-lg overflow-hidden bg-[#101010] min-h-[460px] lg:min-h-[540px] flex items-center"
        >
          {/* Moody Dark + Orange Abstract Background */}
          <motion.img
            src={ctaAbstract}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            initial={{ scale: 1.08 }}
            animate={isSectionVisible ? { scale: 1 } : { scale: 1.08 }}
            transition={{ duration: 1.4, ease: EASE_EDITORIAL }}
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-linear-to-r/srgb from-[#101010]/65 via-[#101010]/35 to-[#101010]/55" />

          {/* Content Grid */}
          <div className="relative z-10 w-full p-5 sm:p-8 md:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left Floating Contact Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={isSectionVisible ? "visible" : "hidden"}
              className="order-2 lg:order-1 lg:col-span-5 bg-white rounded-md overflow-hidden shadow-2xl"
            >
              {/* Dark/Orange Top Strip */}
              <div className="bg-[#5A1E0C] bg-linear-to-r/srgb from-[#5A1E0C] to-[#F4511E] px-6 py-4 text-center">
                <span className="text-sm font-bold text-white tracking-tight">
                  Ramees
                </span>
              </div>

              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  {submittedUrl ? (
                    <motion.div
                      key="submitted"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="py-8 sm:py-10 text-center space-y-3"
                    >
                      <CheckCircle2 className="w-10 h-10 text-[#F4511E] mx-auto" />
                      <h3 className="text-lg font-bold text-[#101010]">
                        Opening WhatsApp
                      </h3>
                      <p className="text-xs text-[#777777] max-w-xs mx-auto">
                        Your message is pre-filled for WhatsApp. If it
                        didn&apos;t open automatically, click below to continue.
                      </p>
                      <div className="pt-2 flex flex-col items-center gap-3">
                        <motion.a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SNAPPY}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-[#101010] text-[11px] font-bold uppercase tracking-widest rounded-xs hover:bg-[#1ebe5d] transition-colors"
                        >
                          <FaWhatsapp className="w-4 h-4" />
                          Open WhatsApp
                        </motion.a>
                        <button
                          type="button"
                          onClick={() => setSubmittedUrl("")}
                          className="text-xs font-bold uppercase tracking-wider text-[#F4511E] hover:underline cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <h3 className="text-base font-bold text-[#101010] text-center mb-4">
                        Reach Out to Me
                      </h3>

                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] font-semibold text-[#555555] mb-1"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Enter name"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2.5 text-base sm:text-xs bg-[#F7F7F7] border border-[#E6E6E6] rounded-xs text-[#101010] placeholder:text-[#999999] focus:outline-none focus:border-[#F4511E] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-semibold text-[#555555] mb-1"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="Enter email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2.5 text-base sm:text-xs bg-[#F7F7F7] border border-[#E6E6E6] rounded-xs text-[#101010] placeholder:text-[#999999] focus:outline-none focus:border-[#F4511E] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-[11px] font-semibold text-[#555555] mb-1"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          placeholder="Tell me about your project..."
                          value={formState.message}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              message: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2.5 text-base sm:text-xs bg-[#F7F7F7] border border-[#E6E6E6] rounded-xs text-[#101010] placeholder:text-[#999999] focus:outline-none focus:border-[#F4511E] transition-colors resize-none"
                        />
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.985 }}
                        transition={SPRING_SNAPPY}
                        className="w-full py-3 bg-[#101010] text-white text-[11px] font-bold uppercase tracking-widest rounded-xs hover:bg-[#F4511E] active:bg-[#F4511E] transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                        <span>SEND TO WHATSAPP</span>
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right Oversized Typography */}
            <div className="order-1 lg:order-2 lg:col-span-7 text-white space-y-5 sm:space-y-6 lg:pl-6">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={isSectionVisible ? "visible" : "hidden"}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[#101010]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4511E]" />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  LET&apos;S CONNECT
                </span>
              </motion.div>

              <AnimatedText
                text="LET'S BUILD TOGETHER"
                as="h2"
                className="text-[clamp(1.85rem,7.5vw,4.5rem)] font-black uppercase editorial-heading text-white"
              />

              <motion.p
                variants={fadeUp}
                custom={0.15}
                initial="hidden"
                animate={isSectionVisible ? "visible" : "hidden"}
                className="text-sm sm:text-base text-white/80 max-w-md leading-relaxed"
              >
                Looking for a Full Stack Developer? Let's turn your ideas into
                scalable, responsive, and user-friendly websites and web
                applications.
              </motion.p>

              <motion.div
                variants={fadeUp}
                custom={0.22}
                initial="hidden"
                animate={isSectionVisible ? "visible" : "hidden"}
                className="flex flex-wrap gap-3"
              >
                <a
                  href="mailto:rameesc985@gmail.com"
                  className="inline-flex items-center gap-2 max-w-full px-4 sm:px-5 py-3 bg-[#F4511E] text-white text-xs font-bold tracking-widest rounded-sm hover:bg-white hover:text-[#101010] active:bg-white active:text-[#101010] transition-colors"
                >
                  <span className="break-all sm:break-normal">
                    rameesc985@gmail.com
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href="tel:+918086842985"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-white hover:text-[#101010] active:bg-white active:text-[#101010] transition-colors"
                >
                  +91 8086842985
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
