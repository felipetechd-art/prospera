import React, { useState, useEffect } from "react";
import { MapPin, ExternalLink, ArrowRight, Lock, Sparkles, Building2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "motion/react";

export interface ShowcaseProperty {
  id: string;
  title: string;
  location: string;
  image: string;
  link: string;
  strategy: "BTL" | "HMO" | "FLIP";
  price: string;
  expectedYield: string;
  description?: string;
}

export const DEFAULT_PROPERTIES: ShowcaseProperty[] = [
  {
    id: "prop-1",
    title: "Clive Road Premium Portfolio",
    location: "Manchester, M14",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    link: "https://www.rightmove.co.uk",
    strategy: "BTL",
    price: "£165,000",
    expectedYield: "7.8% p.a.",
    description: "Fully managed traditional buy-to-let property in a highly demanded commuter zone."
  },
  {
    id: "prop-2",
    title: "Chapel Allerton Professional HMO",
    location: "Leeds, LS7",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    link: "https://www.zoopla.co.uk",
    strategy: "HMO",
    price: "£320,000",
    expectedYield: "12.2% p.a.",
    description: "Luxury 6-bedroom house with en-suites, high tenancy history near central tech hubs."
  },
  {
    id: "prop-3",
    title: "Stanley Tower Regeneration Flip",
    location: "Liverpool Quays, L3",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    link: "https://www.rightmove.co.uk",
    strategy: "FLIP",
    price: "£195,000",
    expectedYield: "18.5% ROI",
    description: "Off-market acquisition with pre-negotiated refurbishment cost and secured exit strategy."
  }
];

interface ShowcaseProps {
  onOpenAdmin: () => void;
  refreshTrigger: number;
}

export default function Showcase({ onOpenAdmin, refreshTrigger }: ShowcaseProps) {
  const { t, language } = useLanguage();
  const [properties, setProperties] = useState<ShowcaseProperty[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("prospera_properties");
      if (stored) {
        setProperties(JSON.parse(stored));
      } else {
        localStorage.setItem("prospera_properties", JSON.stringify(DEFAULT_PROPERTIES));
        setProperties(DEFAULT_PROPERTIES);
      }
    } catch (e) {
      console.error("Failed to read from localStorage", e);
      setProperties(DEFAULT_PROPERTIES);
    }
  }, [refreshTrigger]);

  return (
    <section id="vitrine" className="py-24 bg-brand-dark relative border-t border-white/5">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-yellow animate-pulse" />
              <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase">
                {language === "PT" ? "OPORTUNIDADES EM TEMPO REAL" : "LIVE OPPORTUNITIES"}
              </span>
            </div>
            <h2 className="text-4xl sm:text-[3.2rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 leading-[0.95] tracking-tighter uppercase">
              {language === "PT" ? "Vitrine de Imóveis de Elite" : "Elite Property Showcase"}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-lg font-light pt-1">
              {language === "PT" 
                ? "Explore ativos britânicos ativos e estruturados prontos para alavancagem bancária ou herança patrimonial."
                : "Explore highly-vetted active UK assets ready for institutional leverage or high-yielding capital growth."}
            </p>
          </div>
        </div>

        {/* Showcase Grid */}
        {properties.length === 0 ? (
          <div className="text-center py-20 px-4 rounded-3xl bg-brand-gray/25 border border-white/5">
            <Building2 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 font-medium">
              {language === "PT" ? "Nenhuma propriedade disponível no momento." : "No properties available at the moment."}
            </p>
            <button
              onClick={() => {
                localStorage.setItem("prospera_properties", JSON.stringify(DEFAULT_PROPERTIES));
                setProperties(DEFAULT_PROPERTIES);
              }}
              className="mt-4 px-6 py-2.5 bg-brand-yellow text-brand-black text-xs font-bold rounded-full uppercase"
            >
              Recarregar Originais
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="showcase-properties-grid">
            {properties.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col rounded-2xl bg-[#0e0e0e]/90 border border-white/5 overflow-hidden shadow-2xl h-full relative"
              >
                {/* Status Bar */}
                <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 bg-brand-black/80 border border-white/10 backdrop-blur-md rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[9px] font-bold tracking-wider text-green-400 uppercase">
                    {language === "PT" ? "ATIVO" : "LIVE DEAL"}
                  </span>
                </div>

                {/* Strategy Pill */}
                <span className="absolute top-4 left-4 z-20 px-3.5 py-1 text-[9px] font-black font-sans tracking-[0.2em] rounded-full uppercase bg-brand-yellow text-brand-black shadow-md">
                  {item.strategy}
                </span>

                {/* Photo Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-gray/40">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback image search/placeholder in case URL is broken
                      e.currentTarget.src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
                </div>

                {/* Property Details */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    {/* Location with map pin */}
                    <div className="flex items-center gap-1.5 text-brand-yellow">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[9px] font-sans font-bold tracking-[0.25em] uppercase text-ellipsis overflow-hidden whitespace-nowrap">
                        {item.location}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg sm:text-xl font-black text-white tracking-tight uppercase leading-snug group-hover:text-brand-yellow transition-colors">
                      {item.title}
                    </h3>

                    {/* Yield info / Financials */}
                    <div className="grid grid-cols-2 gap-2 py-2 border-y border-white/5 my-2">
                      <div>
                        <span className="text-[9px] text-gray-500 block uppercase tracking-wider">
                          {language === "PT" ? "PREÇO ESTIMADO" : "EST. INVESTMENT"}
                        </span>
                        <span className="text-white font-mono font-bold text-sm">
                          {item.price || "Contactar"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-500 block uppercase tracking-wider">
                          {language === "PT" ? "RETORNO PROJETADO" : "EXPECTED RETURN"}
                        </span>
                        <span className="text-brand-yellow font-mono font-bold text-sm">
                          {item.expectedYield || "10%+"}
                        </span>
                      </div>
                    </div>

                    {/* Brief description */}
                    {item.description && (
                      <p className="text-gray-400 text-xs font-medium leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* External Rightmove/Zoopla Real Link */}
                  <a
                    href={item.link.startsWith("http") ? item.link : `https://${item.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-full bg-white/5 border border-white/10 hover:border-transparent hover:bg-brand-yellow hover:text-brand-black text-white font-bold text-[10px] tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-200 hover:scale-102 active:scale-95 text-center"
                  >
                    <span>{language === "PT" ? "QUERO SABER MAIS" : "LEARN MORE"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
