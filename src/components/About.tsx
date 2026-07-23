import React from "react";
import { Target, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre-nos" className="py-24 bg-brand-black relative overflow-hidden">
      {" "}
      {/* Decorative subtle background glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
            {t("about_tag")}
          </span>
          <h2 className="text-4xl sm:text-[3.5rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 tracking-tighter uppercase leading-[0.9]">
            {t("about_title")}
          </h2>
        </div>

        {/* Narrative columns or blocks */}
        <div className="max-w-4xl mx-auto space-y-12 text-center" id="about-narrative">
          {/* Paragraph 1 highlighted with the gold target pill indicator */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-left bg-brand-gray/25 border border-white/5 p-6 sm:p-8 rounded-2xl relative overflow-hidden shadow-xl">
            <div className="absolute top-0 left-0 w-2 h-full bg-brand-yellow" />
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-brand-yellow/20 bg-brand-yellow/10 text-brand-yellow">
              {/* Concentric circle bullet matching image */}
              <div className="w-5 h-5 rounded-full border-4 border-brand-yellow flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
              </div>
            </div>
            <p className="font-display text-[1.125rem] sm:text-[1.35rem] font-black text-white uppercase tracking-tight leading-snug md:flex-1">
              {t("about_highlight_text")}
            </p>
          </div>
        </div>

        {/* MISSION & VISION CARDS (Horizontal block of 2 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 max-w-4xl mx-auto" id="mission-vision-grid">
          {/* MISSAO (Dark sleek glass Card) */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col p-8 sm:p-10 rounded-2xl bg-brand-gray/30 border border-white/10 relative overflow-hidden group shadow-lg"
          >
            {/* Bullseye Icon with concentric circles */}
            <div className="mb-8 w-14 h-14 flex items-center justify-center rounded-full bg-brand-yellow/15 border border-brand-yellow/20 text-brand-yellow group-hover:bg-brand-yellow/25 transition-all duration-300">
              <Target className="w-7 h-7" />
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 tracking-tighter uppercase mb-4">
              {t("about_mission_title")}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed font-semibold">
              {t("about_mission_text")}
            </p>
          </motion.div>

          {/* VISAO (Beautiful Dark Card with Yellow Border) */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col p-8 sm:p-10 rounded-2xl bg-brand-gray/30 border-2 border-brand-yellow relative overflow-hidden group shadow-xl"
          >
            {/* Eye Icon */}
            <div className="mb-8 w-14 h-14 flex items-center justify-center rounded-full bg-brand-yellow/15 border border-brand-yellow/20 text-brand-yellow group-hover:bg-brand-yellow/25 transition-all duration-300">
              <Eye className="w-7 h-7" />
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 tracking-tighter uppercase mb-4">
              {t("about_vision_title")}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed font-semibold">
              {t("about_vision_text")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
