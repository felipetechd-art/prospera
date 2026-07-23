import React from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "motion/react";

export default function ReadyScale() {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-24 bg-brand-black/95 relative overflow-hidden border-t border-white/5">
      {/* Absolute faint background details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-yellow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        {/* Small overline tag */}
        <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
          {t("scale_tag")}
        </span>

        {/* Title in extreme bold tracking-tighter format */}
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/35 max-w-4xl mx-auto leading-[0.9] tracking-tighter uppercase">
          {t("scale_title")}
        </h2>

        {/* Subtitle description */}
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light">
          {t("scale_subtitle")}
        </p>

        {/* Action Button styled as a high-contrast glowing pill */}
        <div className="pt-4">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToContact}
            className="px-10 py-4.5 bg-brand-yellow hover:bg-brand-yellow/95 text-brand-black text-[11px] font-bold tracking-widest rounded-full uppercase transition-all duration-300 inline-flex items-center gap-3 btn-glowing-gold shadow-lg"
          >
            {t("scale_btn")}
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
