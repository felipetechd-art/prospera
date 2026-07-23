import React, { createContext, useContext, useState } from "react";
import { TRANSLATIONS, Language } from "../translations";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS["PT"]) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem("prospera_lang");
      if (stored === "PT" || stored === "EN") {
        return stored as Language;
      }
    } catch (e) {
      console.warn("localStorage not fully accessible:", e);
    }
    return "PT"; // default to PT
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("prospera_lang", lang);
    } catch (e) {
      console.warn("Failed to set localStorage language:", e);
    }
  };

  const t = (key: keyof typeof TRANSLATIONS["PT"]): string => {
    const translationsForLang = TRANSLATIONS[language];
    return translationsForLang[key] || TRANSLATIONS["PT"][key] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
