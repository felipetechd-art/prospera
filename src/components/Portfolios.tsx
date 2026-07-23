import React from "react";
import { MapPin, ArrowRight, ChevronRight } from "lucide-react";
import { PORTFOLIOS } from "../data";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "motion/react";

export default function Portfolios() {
  const { t, language } = useLanguage();

  const triggerPreSelection = (id: string) => {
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

    // Attempt to set form value
    setTimeout(() => {
      const selectElement = document.getElementById("interesse-investimento") as HTMLSelectElement;
      if (selectElement) {
        if (id === "btl") {
          selectElement.value = "Buy-to-Let (BTL)";
        } else if (id === "hmo") {
          selectElement.value = "HMO (Casas de Ocupação Múltipla)";
        } else if (id === "flip") {
          selectElement.value = "Compra e Venda (Flip)";
        }
        // Dispatch change event to core state
        const event = new Event("change", { bubbles: true });
        selectElement.dispatchEvent(event);
      }
    }, 400);
  };

  const localizedPortfolios = [
    {
      id: "btl",
      badge: language === "PT" ? "OPORTUNIDADE" : "OPPORTUNITY",
      badgeType: "opportunity",
      image: PORTFOLIOS[0]?.image || "",
      overline: PORTFOLIOS[0]?.overline || "MANCHESTER / LIVERPOOL",
      title: t("portfolios_btl_title"),
      description: t("portfolios_btl_desc")
    },
    {
      id: "hmo",
      badge: language === "PT" ? "ALTA RENTABILIDADE" : "HIGH YIELD",
      badgeType: "high-yield",
      image: PORTFOLIOS[1]?.image || "",
      overline: PORTFOLIOS[1]?.overline || "HIGH DEMAND ZONES, UK",
      title: t("portfolios_hmo_title"),
      description: t("portfolios_hmo_desc")
    },
    {
      id: "flip",
      badge: language === "PT" ? "PREMIUM" : "PREMIUM",
      badgeType: "premium",
      image: PORTFOLIOS[2]?.image || "",
      overline: PORTFOLIOS[2]?.overline || "DEVELOPING REGIONS",
      title: t("portfolios_flip_title"),
      description: t("portfolios_flip_desc")
    }
  ];

  return (
    <section id="destinos" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl">
            <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
              {t("portfolios_tag")}
            </span>
            <h2 className="text-4xl sm:text-[3.5rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 leading-[0.9] tracking-tighter uppercase">
              {t("portfolios_title")}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-lg font-light pt-1">
              {t("portfolios_subtitle")}
            </p>
          </div>
          
          <button
            onClick={() => triggerPreSelection("btl")}
            className="group inline-flex items-center gap-2.5 text-[10px] font-sans font-bold tracking-[0.25em] text-brand-yellow hover:text-white transition-colors uppercase self-start md:self-auto"
            id="all-destinations-link"
          >
            {t("portfolios_view_all")}
            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3 Portfolio Card Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="portfolios-cards-grid"
        >
          {localizedPortfolios.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col rounded-2xl bg-brand-gray/25 border border-white/5 overflow-hidden shadow-xl h-full"
            >
              {/* Image & Badge Wrapper */}
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-gray/40">
                {/* Specific Tiny Tag if Flip */}
                {item.id === "flip" && (
                  <span className="absolute top-3 left-4 z-20 text-[9px] font-bold text-gray-400 tracking-wide">
                    -{t("portfolios_flip_title")}
                  </span>
                )}

                {/* Badge Tag with Pill Layout */}
                <span
                  className={`absolute z-10 left-4 top-8 px-4 py-1.5 text-[9px] font-black font-sans tracking-[0.2em] rounded-full shadow-lg uppercase ${
                    item.badgeType === "opportunity"
                      ? "bg-brand-yellow text-brand-black"
                      : item.badgeType === "high-yield"
                      ? "bg-brand-yellow text-brand-black"
                      : "bg-[#0d2e1c] text-[#a3e635] border border-[#a3e635]/20"
                  }`}
                >
                  {item.badge}
                </span>

                {/* Portfolio Illustration Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Edge overlay shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/95 via-transparent to-black/40" />
              </div>

              {/* Title & Descriptors Box */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  {/* Overline with Map Pin */}
                  <div className="flex items-center gap-1.5 text-brand-yellow">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-sans font-bold tracking-[0.25em] uppercase">
                      {item.overline}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-tighter uppercase leading-tight group-hover:text-brand-yellow transition-colors">
                    {item.title}
                  </h3>

                  {/* Paragraph */}
                  <p className="text-gray-400 text-sm leading-relaxed font-semibold">
                    {item.description}
                  </p>
                </div>

                {/* Action button inside card using nice Pill Styling */}
                <button
                  onClick={() => triggerPreSelection(item.id)}
                  className="w-full py-3.5 px-4 rounded-full bg-white/5 border border-white/10 hover:border-transparent hover:bg-brand-yellow hover:text-brand-black text-white font-bold text-[11px] tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 btn-glowing-white"
                >
                  {t("portfolios_invest_now")}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
