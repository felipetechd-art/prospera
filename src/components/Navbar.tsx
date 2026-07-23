import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "motion/react";
import logoImg from "../assets/images/regenerated_image_1779499216253.png";

interface NavbarProps {
  onOpenAdmin: () => void;
}

export default function Navbar({ onOpenAdmin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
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

  const navLinks = [
    { label: t("nav_sobre_nos"), href: "#sobre-nos" },
    { label: t("nav_destinos"), href: "#destinos" },
    { label: language === "PT" ? "Vitrine" : "Showcase", href: "#vitrine" },
    { label: t("nav_duvidas"), href: "#faq" },
    { label: t("nav_contato"), href: "#contato" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-brand-black/95 border-b border-white/10 backdrop-blur-md py-4 shadow-xl"
          : "bg-transparent py-6"
      }`}
      id="main-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* LOGO */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 group"
          id="brand-logo-link"
        >
          {/* Custom Prospera Brand Logo Image */}
          <img
            src={logoImg}
            alt="Prospera Brand Logo"
            className="w-[62px] h-[70px] object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <span className="font-display font-bold not-italic text-white text-[1.35rem] transition-colors group-hover:text-brand-yellow tracking-tighter uppercase">
            PROSPERA
          </span>
        </a>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden lg:flex items-center gap-7 text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 lg:ml-12" id="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-white/50 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ACTION BUTTON & FLAGS */}
        <div className="hidden lg:flex items-center gap-6" id="desktop-actions">
          {/* Language flags side-by-side */}
          <div className="flex items-center gap-3 border-r border-white/15 pr-6">
            {/* Brazil flag */}
            <button
              onClick={() => setLanguage("PT")}
              className={`w-8 h-8 rounded-full overflow-hidden border transition-all flex items-center justify-center relative cursor-pointer hover:scale-110 active:scale-95 ${
                language === "PT"
                  ? "border-brand-yellow ring-2 ring-brand-yellow/50 bg-white/10 scale-110 opacity-100 shadow-[0_0_12px_rgba(234,179,8,0.25)]"
                  : "border-white/30 opacity-75 hover:opacity-100 hover:border-white/50"
              }`}
              title="Português (Brasil)"
            >
              <img
                src="https://flagcdn.com/w40/br.png"
                alt="BR"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>

            {/* UK flag */}
            <button
              onClick={() => setLanguage("EN")}
              className={`w-8 h-8 rounded-full overflow-hidden border transition-all flex items-center justify-center relative cursor-pointer hover:scale-110 active:scale-95 ${
                language === "EN"
                  ? "border-brand-yellow ring-2 ring-brand-yellow/50 bg-white/10 scale-110 opacity-100 shadow-[0_0_12px_rgba(234,179,8,0.25)]"
                  : "border-white/30 opacity-75 hover:opacity-100 hover:border-white/50"
              }`}
              title="English (UK)"
            >
              <img
                src="https://flagcdn.com/w40/gb.png"
                alt="GB"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          </div>

          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#contato");
            }}
            className="px-6 py-2.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-[11px] font-bold tracking-widest rounded-full uppercase flex items-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 btn-glowing-gold"
            id="nav-invista-agora"
          >
            {t("nav_invista_agora")}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex lg:hidden items-center gap-4">
          {/* Mobile flag tags */}
          <div className="flex items-center gap-3 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
            <button
              onClick={() => setLanguage("PT")}
              className={`w-5 h-5 rounded-full overflow-hidden border transition-all duration-200 cursor-pointer flex items-center justify-center ${
                language === "PT" 
                  ? "border-brand-yellow ring-2 ring-brand-yellow/30 opacity-100 scale-110" 
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
              aria-label="Português"
            >
              <img
                src="https://flagcdn.com/w40/br.png"
                alt="BR"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
            <button
              onClick={() => setLanguage("EN")}
              className={`w-5 h-5 rounded-full overflow-hidden border transition-all duration-200 cursor-pointer flex items-center justify-center ${
                language === "EN" 
                  ? "border-brand-yellow ring-2 ring-brand-yellow/30 opacity-100 scale-110" 
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
              aria-label="English"
            >
              <img
                src="https://flagcdn.com/w40/gb.png"
                alt="GB"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white hover:text-brand-yellow transition-colors duration-200"
            aria-label="Toggle menu"
            id="mobile-menu-burger"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-brand-dark/95 border-b border-white/10 backdrop-blur-lg absolute top-full left-0 w-full overflow-hidden"
            id="mobile-nav-panel"
          >
            <div className="px-5 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-gray-300 hover:text-brand-yellow font-display text-sm font-semibold tracking-wider uppercase transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#contato");
                  }}
                  className="w-full text-center py-3 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black text-xs font-extrabold tracking-widest rounded block transition-all uppercase"
                >
                  {t("nav_invista_agora")}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

