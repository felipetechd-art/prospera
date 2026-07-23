import React from "react";
import { Zap, History, ShieldCheck, TrendingUp, Crown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "motion/react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap: Zap,
  History: History,
  ShieldCheck: ShieldCheck,
  TrendingUp: TrendingUp,
  Crown: Crown
};

export default function Principles() {
  const { t } = useLanguage();

  const localizedPrinciples = [
    {
      title: t("principles_item1_title"),
      description: t("principles_item1_desc"),
      iconName: "Zap"
    },
    {
      title: t("principles_item2_title"),
      description: t("principles_item2_desc"),
      iconName: "History"
    },
    {
      title: t("principles_item3_title"),
      description: t("principles_item3_desc"),
      iconName: "ShieldCheck"
    },
    {
      title: t("principles_item4_title"),
      description: t("principles_item4_desc"),
      iconName: "TrendingUp"
    },
    {
      title: t("principles_item5_title"),
      description: t("principles_item5_desc"),
      iconName: "Crown"
    }
  ];

  return (
    <section className="py-24 bg-brand-black/95 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
            {t("principles_tag")}
          </span>
          <h2 className="text-3xl sm:text-[3.25rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 leading-[0.9] tracking-tighter uppercase max-w-4xl mx-auto">
            {t("principles_title")}
          </h2>
        </div>

        {/* 5 Column Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5"
          id="principles-grid-row"
        >
          {localizedPrinciples.map((principle, index) => {
            const IconComponent = iconMap[principle.iconName] || Zap;
            return (
              <motion.div
                key={principle.title}
                whileHover={{ y: -4, borderColor: "rgba(242, 200, 17, 0.25)" }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-start p-4 sm:p-5 rounded-xl bg-brand-gray/15 border border-white/5 group shadow-sm"
              >
                {/* Micro Golden Icon Container with rounded-full badge outline */}
                <div className="w-10 h-10 rounded-full border border-brand-yellow/15 bg-brand-yellow/5 flex items-center justify-center text-brand-yellow mb-3.5 group-hover:bg-brand-yellow/15 group-hover:scale-105 transition-all duration-200">
                  <IconComponent className="w-5 h-5 stroke-[2]" />
                </div>

                {/* Text Content */}
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-black text-white tracking-widest uppercase group-hover:text-brand-yellow transition-colors">
                    {principle.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                    {principle.description}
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
