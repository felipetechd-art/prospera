import React from "react";
import { Mail, MessageCircle, ArrowUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import logoImg from "../assets/images/regenerated_image_1779499216253.png";

interface FooterProps {
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  const { t, language } = useLanguage();

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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

  return (
    <footer className="bg-brand-black/99 text-gray-500 text-xs border-t border-white/5 pt-16 pb-12 relative" id="page-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          {/* Column 1: Logo and details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              {/* Brand Logo Image matching the header */}
              <img
                src={logoImg}
                alt="Prospera Brand Logo"
                className="w-[62px] h-[70px] object-contain transition-transform duration-300"
              />
              <span className="font-display font-bold not-italic text-white text-[1.35rem] tracking-tighter uppercase">
                PROSPERA.
              </span>
            </div>

            <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-sm">
              {t("footer_desc")}
            </p>
          </div>

          {/* Column 2: Quick navigation anchors */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-black text-white tracking-[0.2em] uppercase">
              {t("footer_quick_links")}
            </h4>
            <div className="flex flex-col space-y-2.5 font-semibold text-sm">
              <a
                href="#inicio"
                onClick={(e) => scrollToAnchor(e, "#inicio")}
                className="text-gray-400 hover:text-brand-yellow transition-colors duration-150"
              >
                {t("nav_inicio")}
              </a>
              <a
                href="#sobre-nos"
                onClick={(e) => scrollToAnchor(e, "#sobre-nos")}
                className="text-gray-400 hover:text-brand-yellow transition-colors duration-150"
              >
                {t("nav_sobre_nos")}
              </a>
              <a
                href="#destinos"
                onClick={(e) => scrollToAnchor(e, "#destinos")}
                className="text-gray-400 hover:text-brand-yellow transition-colors duration-150"
              >
                {t("nav_destinos")}
              </a>
              <a
                href="#pacotes"
                onClick={(e) => scrollToAnchor(e, "#pacotes")}
                className="text-gray-400 hover:text-brand-yellow transition-colors duration-150"
              >
                {t("nav_pacotes")}
              </a>
            </div>
          </div>

          {/* Column 3: Contacts */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-black text-white tracking-[0.2em] uppercase">
              {t("footer_contact")}
            </h4>
            <div className="space-y-4">
              {/* Email layout */}
              <div className="flex items-center gap-3 text-sm font-semibold">
                <div className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-brand-yellow shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <a
                  href="mailto:administracao.prospera@gmail.com"
                  className="text-gray-300 hover:text-brand-yellow transition-colors"
                >
                  administracao.prospera@gmail.com
                </a>
              </div>

              {/* Green direct whatsapp badge matching picture */}
              <div className="pt-2">
                <a
                  href="https://wa.me/447452818170"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/25 hover:text-green-300 transition-all font-mono font-bold tracking-wider"
                >
                  <MessageCircle className="w-4.5 h-4.5 fill-current border-none stroke-none" />
                  +44 7452 818170
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line information */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-bold text-gray-500 tracking-wider">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <span>© 2026 PROGRAMA PROSPERA. {t("footer_rights")}</span>
            {language === "EN" && (
              <span className="text-gray-500/80 font-normal normal-case text-[10px] tracking-wide">
                This is not financial advice
              </span>
            )}
          </div>

          {/* Quick terms */}
          <div className="flex items-center gap-6 font-bold uppercase">
            <button
              onClick={onOpenAdmin}
              className="hover:text-brand-yellow transition-colors cursor-pointer"
            >
              {language === "PT" ? "Área do Cliente" : "Client Area"}
            </button>
            <a href="#privacy" className="hover:text-brand-yellow transition-colors">
              {t("footer_privacy")}
            </a>
            <a href="#terms" className="hover:text-brand-yellow transition-colors">
              {t("footer_terms")}
            </a>
            
            {/* Scroll Up Button */}
            <button
              onClick={scrollUp}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-yellow hover:text-brand-black flex items-center justify-center transition-all cursor-pointer"
              title="Scroll up"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
