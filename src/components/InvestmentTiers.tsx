import React from "react";
import { Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "motion/react";

export default function InvestmentTiers() {
  const { t, language } = useLanguage();

  const selectTierForConsultation = (tierId: string, amount: string) => {
    // Scroll smoothly to contact form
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

    // Set form selects
    setTimeout(() => {
      const selectBudget = document.getElementById("valor-investimento") as HTMLSelectElement;
      if (selectBudget) {
        if (tierId === "seed") {
          selectBudget.value = language === "PT" ? "Até £50,000" : "Up to £50,000";
        } else if (tierId === "growth") {
          selectBudget.value = language === "PT" ? "£50,000 - £100,000" : "£50,000 to £100,000";
        } else if (tierId === "prosperous") {
          selectBudget.value = language === "PT" ? "Mais de £100,000" : "Over £100,000";
        }
        const event = new Event("change", { bubbles: true });
        selectBudget.dispatchEvent(event);
      }
    }, 400);
  };

  const localizedTiers = [
    {
      id: "seed",
      tier: "SEED",
      interest: "8% p.a.",
      investmentAmount: "£10,000",
      features: [
        t("tiers_seed_feat1"),
        t("tiers_seed_feat2")
      ],
      highlighted: false
    },
    {
      id: "growth",
      tier: "GROWTH",
      interest: "10% p.a.",
      investmentAmount: "£50,000",
      features: [
        t("tiers_growth_feat1"),
        t("tiers_growth_feat2")
      ],
      highlighted: true
    },
    {
      id: "prosperous",
      tier: "PROSPEROUS",
      interest: "14% p.a.",
      investmentAmount: "£100,000",
      features: [
        t("tiers_prosperous_feat1"),
        t("tiers_prosperous_feat2")
      ],
      highlighted: false
    }
  ];

  return (
    <section id="pacotes" className="py-24 bg-brand-black/95 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headers */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
            {t("tiers_tag")}
          </span>
          <h2 className="text-4xl sm:text-[3.5rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 leading-[0.9] tracking-tighter uppercase">
            {t("tiers_title")}
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed font-light">
            {t("tiers_subtitle")}
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto"
          id="pricing-tiers-cards-row"
        >
          {localizedTiers.map((tier) => (
            <motion.div
              key={tier.id}
              whileHover={{ y: tier.highlighted ? -4 : -8 }}
              transition={{ duration: 0.2 }}
              className={`p-8 sm:p-10 rounded-2xl flex flex-col justify-between tracking-normal relative overflow-hidden shadow-xl ${
                tier.highlighted
                  ? "bg-brand-yellow text-brand-black md:scale-105 z-10 border-none ring-4 ring-brand-yellow/15"
                  : "bg-brand-gray/25 text-white border border-white/10"
              }`}
            >
              {/* Gold card glow */}
              {tier.highlighted && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl pointer-events-none" />
              )}

              {/* CARD HEADER */}
              <div className="space-y-4">
                {/* Seed / Growth / Prosperous label with loose tracking */}
                <span
                  className={`text-[10px] tracking-[0.25em] font-sans font-bold uppercase block ${
                    tier.highlighted ? "text-brand-black/70" : "text-brand-yellow"
                  }`}
                >
                  {tier.tier}
                </span>

                {/* Return Percentage with Huge font size and tight leading & tracking */}
                <div className="space-y-1">
                  <span
                    className={`font-display text-5xl sm:text-[4rem] font-black tracking-tighter uppercase block leading-none ${
                      tier.highlighted ? "text-brand-black" : "text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/60"
                    }`}
                  >
                    {tier.interest}
                  </span>
                  <span
                    className={`text-[9px] font-sans font-bold tracking-[0.25em] uppercase block ${
                      tier.highlighted ? "text-brand-black/60" : "text-white/40"
                    }`}
                  >
                    {t("tiers_returns")}
                  </span>
                </div>

                {/* Separator */}
                <hr
                  className={`my-6 ${
                    tier.highlighted ? "border-brand-black/10" : "border-white/5"
                  }`}
                />

                {/* Investment value range line */}
                <p className="text-sm">
                  <span className={tier.highlighted ? "text-brand-black/70" : "text-gray-400"}>
                    {t("tiers_initial_investment")}
                  </span>
                  <span className={`font-black text-base ${tier.highlighted ? "text-brand-black" : "text-white"}`}>
                    {tier.investmentAmount}
                  </span>
                </p>

                {/* Check list */}
                <ul className="space-y-3.5 mt-6 text-sm font-semibold">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          tier.highlighted
                            ? "bg-brand-black text-brand-yellow"
                            : "bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/10"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className={tier.highlighted ? "text-brand-black/90" : "text-gray-300"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ACTION CALL BUTTON - Pill-badge shaped & hover animated */}
              <button
                onClick={() => selectTierForConsultation(tier.id, tier.investmentAmount)}
                className={`w-full py-4 rounded-full font-black text-xs tracking-widest uppercase mt-8 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-md ${
                  tier.highlighted
                    ? "bg-brand-black text-brand-yellow hover:bg-brand-black/90 btn-glowing-gold"
                    : "bg-brand-yellow text-brand-black hover:bg-brand-yellow/90 btn-glowing-gold"
                }`}
              >
                {t("tiers_select")} {tier.tier}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
