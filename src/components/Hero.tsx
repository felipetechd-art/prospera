import React from "react";
import { Play, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import adrianaImage from "../assets/images/adriana.jpg";

interface HeroProps {
  refreshTrigger?: number;
}

export default function Hero({ refreshTrigger = 0 }: HeroProps) {
  const { t } = useLanguage();
  const defaultLeft = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=70&w=1200&auto=format&fit=crop";
  const [currentHeroBg, setCurrentHeroBg] = React.useState(adrianaImage);
  const [currentHeroLeft, setCurrentHeroLeft] = React.useState(defaultLeft);
  const [webLayout, setWebLayout] = React.useState("split"); // "split" | "left" | "right"
  const [mobileLayout, setMobileLayout] = React.useState("right"); // "right" | "left"
  const [isMobile, setIsMobile] = React.useState(() => typeof window !== "undefined" ? window.innerWidth < 768 : false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  React.useEffect(() => {
    try {
      const storedRight = localStorage.getItem("prospera_hero_bg_image");
      if (storedRight) {
        setCurrentHeroBg(storedRight);
      } else {
        setCurrentHeroBg(adrianaImage);
      }

      const storedLeft = localStorage.getItem("prospera_hero_left_image");
      if (storedLeft) {
        setCurrentHeroLeft(storedLeft);
      } else {
        setCurrentHeroLeft(defaultLeft);
      }

      const storedWebLayout = localStorage.getItem("prospera_hero_web_layout");
      if (storedWebLayout) {
        setWebLayout(storedWebLayout);
      } else {
        setWebLayout("split");
      }

      const storedMobileLayout = localStorage.getItem("prospera_hero_mobile_layout");
      if (storedMobileLayout) {
        setMobileLayout(storedMobileLayout);
      } else {
        setMobileLayout("right");
      }
    } catch (_) {
      setCurrentHeroBg(adrianaImage);
      setCurrentHeroLeft(defaultLeft);
      setWebLayout("split");
      setMobileLayout("right");
    }
  }, [refreshTrigger]);

  const scrollToSection = (selector: string) => {
    const element = document.querySelector(selector);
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

  // Left image visibility classes based on webLayout and mobileLayout
  const leftVisibleClass = 
    (mobileLayout === "left" ? "block w-full " : "hidden ") +
    (webLayout === "split" ? "md:block md:w-1/2 md:left-0" : 
     webLayout === "left" ? "md:block md:w-full md:left-0" : "md:hidden");

  // Right image visibility classes based on webLayout and mobileLayout
  const rightVisibleClass = 
    (mobileLayout === "right" ? "block w-full " : "hidden ") +
    (webLayout === "split" ? "md:block md:w-1/2 md:right-0" : 
     webLayout === "right" ? "md:block md:w-full md:right-0" : "md:hidden");

  const shouldRenderLeft = (isMobile && mobileLayout === "left") || (!isMobile && (webLayout === "split" || webLayout === "left"));
  const shouldRenderRight = (isMobile && mobileLayout === "right") || (!isMobile && (webLayout === "split" || webLayout === "right"));

  const showCenterDivider = webLayout === "split";

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-40 sm:pt-44 md:pt-48 pb-24 overflow-hidden"
    >
      {/* Background with Dark Architectural Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Layered dark radial & linear gradients behind the images */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/85 to-brand-black/35" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-brand-yellow/5 rounded-full blur-[140px]"></div>

        {/* Left half image */}
        {shouldRenderLeft && (
          <div className={`absolute top-0 h-full transition-all duration-500 opacity-60 md:opacity-55 ${leftVisibleClass}`}>
            <div className="relative w-full h-full">
              <img
                src={currentHeroLeft}
                alt="Hero Left Background"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
                fetchpriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black/60 z-10" />
            </div>
          </div>
        )}

        {/* Right half image */}
        {shouldRenderRight && (
          <div className={`absolute top-0 h-full transition-all duration-500 opacity-60 md:opacity-75 ${rightVisibleClass}`}>
            <div className="relative w-full h-full">
              <img
                src={currentHeroBg}
                alt="Hero Background"
                className="absolute inset-0 w-full h-full object-cover object-[center_25%] md:object-[left_top]"
                loading="eager"
                fetchpriority="high"
              />
              {/* Smooth gradient masks to blend Adriana into the dark theme */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/50 to-brand-black/10 md:to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black/60 z-10" />
            </div>
          </div>
        )}

        {/* Smooth central division transition mask - Desktop only */}
        {showCenterDivider && (
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-48 bg-gradient-to-r from-transparent via-brand-black to-transparent pointer-events-none hidden md:block z-10" />
        )}

        {/* Soft dark overlay on top of everything to guarantee outstanding typography contrast */}
        <div className="absolute inset-0 bg-black/45 md:bg-black/30 z-10" />
      </div>

      {/* Main Content Info */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        {/* Animated Headline with Huge Bold Typography formatting */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Refined pill-badge from the reference theme */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-pulse" />
            <span className="text-[9px] sm:text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-white/50 animate-fade-in">
              {t("hero_badge")}
            </span>
          </div>
          
          <h1 className="title-huge-bold text-[3.25rem] sm:text-[5.5rem] md:text-[80px] leading-[0.9] tracking-tighter text-white max-w-5xl">
            <span className="block drop-shadow-lg text-white md:text-[80px] w-full md:max-w-[900px] mx-auto">{t("hero_title_line1")}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-yellow to-white/20 drop-shadow-lg md:text-[80px] md:leading-[90px]">{t("hero_title_line2")}</span>
          </h1>
        </motion.div>

        {/* Paragraph Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 md:mt-12 text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl font-sans font-light leading-relaxed max-w-2xl px-4"
        >
          {t("hero_description")}
        </motion.p>

        {/* Hero Button Actions with high-contrast pill styling and glowing white/yellow shadows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
          id="hero-actions-container"
        >
          <button
            onClick={() => scrollToSection("#contato")}
            className="w-full sm:w-auto px-8 py-4 bg-brand-yellow hover:bg-brand-yellow/95 text-brand-black text-xs font-black tracking-widest rounded-full uppercase transition-all duration-300 ease-out flex items-center justify-center gap-3 cursor-pointer btn-glowing-gold hover:scale-105 active:scale-95 transform will-change-transform"
            id="hero-primary-btn"
          >
            {t("hero_primary_btn")}
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => scrollToSection("#sobre-nos")}
            className="w-full sm:w-auto px-8 py-4 bg-black/40 hover:bg-white/5 border border-white/10 text-white text-xs font-bold tracking-widest rounded-full uppercase transition-all duration-300 ease-out flex items-center justify-center gap-3 cursor-pointer backdrop-blur-sm hover:scale-105 active:scale-95 btn-glowing-white transform will-change-transform"
            id="hero-secondary-btn"
          >
            <Play className="w-4 h-4 text-brand-yellow fill-brand-yellow" strokeWidth={1.5} />
            {t("hero_secondary_btn")}
          </button>
        </motion.div>

        {/* Bottom Scroll mouse indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 sm:mt-20 lg:mt-24 flex flex-col items-center gap-2"
          id="scroller-indicator"
        >
          <span className="text-[9px] tracking-[0.35em] text-white/30 font-bold uppercase animate-pulse">
            {t("hero_explore")}
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-white/10 p-1 flex justify-center bg-brand-black/20">
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 rounded-full bg-brand-yellow"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

