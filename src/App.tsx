/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Principles from "./components/Principles";
import Stats from "./components/Stats";
import Portfolios from "./components/Portfolios";
import Showcase from "./components/Showcase";
import AdminModal from "./components/AdminModal";
import FAQ from "./components/FAQ";
import ReadyScale from "./components/ReadyScale";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { useLanguage } from "./context/LanguageContext";

export default function App() {
  const { language, t } = useLanguage();
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const triggerShowcaseRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  // Dynamic SEO Synchronization
  useEffect(() => {
    // 1. Update browser tab title
    document.title = t("seo_title");

    // 2. Adjust root HTML lang attribute
    document.documentElement.lang = language === "PT" ? "pt-BR" : "en-GB";

    // 3. Dynamically rewrite head meta tags for runtime indexers and user context
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("seo_description"));
    }

    const metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (metaOgTitle) {
      metaOgTitle.setAttribute("content", t("seo_title"));
    }

    const metaOgDesc = document.querySelector('meta[property="og:description"]');
    if (metaOgDesc) {
      metaOgDesc.setAttribute("content", t("seo_description"));
    }

    const metaTwitterTitle = document.querySelector('meta[name="twitter:title"], meta[property="twitter:title"]');
    if (metaTwitterTitle) {
      metaTwitterTitle.setAttribute("content", t("seo_title"));
    }

    const metaTwitterDesc = document.querySelector('meta[name="twitter:description"], meta[property="twitter:description"]');
    if (metaTwitterDesc) {
      metaTwitterDesc.setAttribute("content", t("seo_description"));
    }
  }, [language, t]);

  return (
    <div className="bg-brand-black min-h-screen text-white relative font-sans selection:bg-brand-yellow selection:text-brand-black">
      {/* Navigation Header bar */}
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Main Blocks */}
      <main className="relative">
        {/* Hero Section */}
        <Hero refreshTrigger={refreshTrigger} />

        {/* About Section */}
        <About />

        {/* Principles Section (Nossos Valores) */}
        <Principles />

        {/* Numerical Metrics Section */}
        <Stats />

        {/* Curated Portfolios Section (Destinos) */}
        <Portfolios />

        {/* Real Estate Showcase (Vitrine de Imóveis no Reino Unido) */}
        <Showcase onOpenAdmin={() => setIsAdminOpen(true)} refreshTrigger={refreshTrigger} />

        {/* FAQ with accordion */}
        <FAQ />

        {/* Conversion banner */}
        <ReadyScale />

        {/* Interactive Consultation Form */}
        <ContactForm refreshTrigger={refreshTrigger} />
      </main>

      {/* Corporate footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Admin Central Dashboard portal overlay */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onRefreshShowcase={triggerShowcaseRefresh}
      />
    </div>
  );
}

