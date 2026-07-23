import React, { useState } from "react";
import { Plus, HelpCircle, Search, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("btl-function");
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useLanguage();

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const localizedFaqItems = [
    {
      id: "btl-function",
      question: t("faq_q1"),
      answer: t("faq_a1")
    },
    {
      id: "ltd-benefits",
      question: t("faq_q2"),
      answer: t("faq_a2")
    },
    {
      id: "min-capital",
      question: t("faq_q3"),
      answer: t("faq_a3")
    },
    {
      id: "yield-calc",
      question: t("faq_q4"),
      answer: t("faq_a4")
    },
    {
      id: "remote-op",
      question: t("faq_q5"),
      answer: t("faq_a5")
    },
    {
      id: "iht-shield",
      question: t("faq_q6"),
      answer: t("faq_a6")
    }
  ];

  // Filter based on search query
  const filteredItems = localizedFaqItems.filter((item) =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-brand-black relative border-t border-white/5 overflow-hidden">
      {/* Decorative ambient gold glow */}
      <div className="absolute right-[-20%] top-[10%] w-[60%] h-[40%] rounded-full bg-brand-yellow/5 blur-[120px] pointer-events-none select-none" />
      <div className="absolute left-[-20%] bottom-[10%] w-[50%] h-[30%] rounded-full bg-white/3 blur-[100px] pointer-events-none select-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14" id="faq-headers">
          <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
            {t("faq_tag")}
          </span>
          <h2 className="text-4xl sm:text-[3.5rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 leading-[0.9] tracking-tighter uppercase mb-4">
            {t("faq_title")}
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed font-light">
            {t("faq_subtitle")}
          </p>
        </div>

        {/* Dynamic Search Bar to enrich the experience */}
        <div className="relative max-w-lg mx-auto mb-12" id="faq-search-box">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-500">
            <Search className="w-4 h-4 text-brand-yellow/50" />
          </div>
          <input
            type="text"
            placeholder={t("faq_search_placeholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-brand-gray/30 border border-white/10 hover:border-white/15 focus:border-brand-yellow/50 rounded-full text-white text-xs placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-yellow/30 transition-all duration-200"
            id="faq-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-4 flex items-center text-[10px] font-sans font-bold tracking-wider text-brand-yellow/80 hover:text-white uppercase transition-colors"
              id="faq-clear-search-btn"
            >
              {t("faq_clear")}
            </button>
          )}
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-4" id="faq-accordion-list">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-brand-gray/35 border-brand-yellow/20 shadow-lg shadow-brand-yellow/[0.02]"
                      : "bg-brand-gray/15 border-white/5 hover:border-white/10"
                  }`}
                  id={`faq-item-${item.id}`}
                >
                  {/* Accordion Toggle Header button */}
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full text-left p-6 sm:p-7 flex justify-between items-center gap-4 cursor-pointer focus:outline-none group select-none"
                    aria-expanded={isOpen}
                    id={`faq-toggle-btn-${item.id}`}
                  >
                    <div className="flex gap-4 items-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isOpen
                          ? "bg-brand-yellow/15 border-brand-yellow/30 text-brand-yellow"
                          : "bg-brand-gray/40 border-white/5 text-gray-500 group-hover:text-white"
                      }`}>
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <span className={`font-display text-xs sm:text-sm font-bold tracking-wide uppercase transition-colors duration-200 ${
                        isOpen ? "text-brand-yellow" : "text-white group-hover:text-brand-yellow"
                      }`}>
                        {item.question}
                      </span>
                    </div>

                    {/* Plus Icon that rotates 45 degrees to dynamic X */}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? "bg-brand-yellow text-brand-black rotate-45" : "bg-white/5 text-gray-400 group-hover:text-white"
                    }`}>
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  </button>

                  {/* Accordion Content Panel (with smooth react height animation) */}
                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{
                      maxHeight: isOpen ? "300px" : "0px",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="px-6 pb-7 sm:px-7 sm:pb-8 pt-0 pl-6 sm:pl-[3.75rem] border-t border-white/[0.03]">
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
                        {item.answer}
                      </p>
                      
                      {/* Interactive CTA helper inside answer to prompt contact */}
                      <button
                        onClick={() => {
                          const element = document.querySelector("#contato");
                          if (element) {
                            const offset = 80;
                            const elementPosition = element.getBoundingClientRect().top;
                            const offsetPosition = elementPosition + window.pageYOffset - offset;
                            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                          }
                        }}
                        className="mt-4 flex items-center gap-1.5 text-[10px] font-sans font-bold tracking-wider text-brand-yellow hover:text-white uppercase transition-colors"
                      >
                        {t("faq_cta")}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-brand-gray/10 rounded-2xl border border-white/5" id="faq-empty-state">
              <p className="text-gray-500 text-xs sm:text-sm font-medium">
                {t("faq_no_results")} "{searchQuery}".
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="mt-3 text-xs font-sans font-bold text-brand-yellow hover:text-white tracking-widest uppercase transition-colors"
              >
                {t("faq_view_all")}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
