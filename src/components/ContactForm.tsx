import React, { useState, useEffect } from "react";
import { Check, Calendar, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SuccessModal from "./SuccessModal";
import CalendarModal from "./CalendarModal";

interface ContactFormProps {
  refreshTrigger?: number;
}

export default function ContactForm({ refreshTrigger = 0 }: ContactFormProps) {
  const { t, language } = useLanguage();

  const [modalOpen, setModalOpen] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [activeWhatsappUrl, setActiveWhatsappUrl] = useState("");
  const [calendarUrl, setCalendarUrl] = useState("https://plataforma.felipedamasceno.com.br/agendar/ea94e34f7d570e45");
  const [supportWhatsappUrl, setSupportWhatsappUrl] = useState("https://wa.me/447452818170");

  useEffect(() => {
    try {
      const storedUrl = localStorage.getItem("prospera_calendar_url");
      if (storedUrl) {
        setCalendarUrl(storedUrl);
      } else {
        setCalendarUrl("https://plataforma.felipedamasceno.com.br/agendar/ea94e34f7d570e45");
      }

      const storedWhatsapp = localStorage.getItem("prospera_whatsapp_url");
      if (storedWhatsapp) {
        setSupportWhatsappUrl(storedWhatsapp);
      } else {
        setSupportWhatsappUrl("https://wa.me/447452818170");
      }
    } catch (e) {
      console.error("Failed to load settings from localStorage", e);
    }
  }, [refreshTrigger]);

  const handleConfirmAgendaSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Redirect to configured WhatsApp support link
    window.open(supportWhatsappUrl, "_blank", "noopener,noreferrer");
    setActiveWhatsappUrl(supportWhatsappUrl);

    // Save state indicator
    try {
      localStorage.setItem("prospera_external_booked", "true");
    } catch (err) {
      console.warn("Storage limits", err);
    }

    // Toggle thank you screen modal (Obrigado)
    setModalOpen(true);
  };

  return (
    <>
      <section id="contato" className="py-24 bg-brand-black relative">
        {/* Subtle backdrop gradient ball */}
        <div className="absolute bottom-20 right-0 w-96 h-[40rem] bg-[#0d2e1c]/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-10 left-10 w-80 h-80 bg-brand-yellow/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT COLUMN: DESCRIPTION INFO & HIGHLIGHT BULLETS */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-brand-yellow uppercase block">
                  {t("contact_tag")}
                </span>
                <h2 className="text-4xl sm:text-[3.5rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/45 leading-[0.9] tracking-tighter uppercase">
                  {t("contact_title")}
                </h2>
                <div className="w-12 h-1.5 bg-brand-yellow rounded mb-4" />
                <p className="text-gray-400 text-sm leading-relaxed font-light pt-2">
                  {t("contact_subtitle")}
                </p>
              </div>

              {/* Value checks boxes */}
              <div className="space-y-6" id="lead-value-indicators">
                {/* Check item 1 */}
                <div className="flex gap-4 items-start bg-brand-gray/25 border border-white/5 p-5 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-[#0d2e1c]/25 border border-[#0d2e1c]/40 text-[#a3e635] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-sans text-white text-xs font-bold uppercase tracking-widest">
                      {t("contact_benefit1_title")}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1 font-semibold leading-relaxed">
                      {t("contact_benefit1_desc")}
                    </p>
                  </div>
                </div>

                {/* Check item 2 */}
                <div className="flex gap-4 items-start bg-brand-gray/25 border border-white/5 p-5 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-[#0d2e1c]/25 border border-[#0d2e1c]/40 text-[#a3e635] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-sans text-white text-xs font-bold uppercase tracking-widest">
                      {t("contact_benefit2_title")}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1 font-semibold leading-relaxed">
                      {t("contact_benefit2_desc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: LEAD CONTACT FORM CARD wrapper */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="w-full max-w-2xl bg-brand-gray/30 border border-white/10 backdrop-blur-md p-5 sm:p-7 rounded-2xl shadow-xl space-y-5">
                
                {/* Header (Always displaying Comece sua Jornada) */}
                <div className="pb-3 border-b border-white/5">
                  <div className="flex justify-between items-center">
                    <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-tighter uppercase" id="form-title">
                      {language === "PT" ? "Comece sua Jornada" : "Start Your Journey"}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[10px] font-sans font-black tracking-widest text-brand-yellow uppercase">
                      <Calendar className="w-3.5 h-3.5 text-brand-yellow" />
                      CO-INVESTMENT BOOKING
                    </div>
                  </div>
                </div>

                {/* Strategic Booking Prompt */}
                <div className="space-y-6 py-4">
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                    {language === "PT"
                      ? "Agende uma conversa estratégica de 60 minutos diretamente com a Adriana para alinhar seu perfil de investidor e explorar as melhores oportunidades exclusivas no mercado imobiliário britânico."
                      : "Schedule an exclusive 60-minute strategic conversation directly with Adriana to align your investor profile and explore the best opportunities in the UK property market."
                    }
                  </p>

                  <div className="space-y-4 pt-2">
                    {/* Primary action button: Open Popup Calendar */}
                    <button
                      onClick={() => setIsCalendarModalOpen(true)}
                      className="w-full py-4.5 bg-brand-yellow hover:bg-brand-yellow/95 text-brand-black font-black text-xs sm:text-sm tracking-widest uppercase rounded-full transition-all duration-200 btn-glowing-gold hover:scale-[1.01] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 shadow-xl"
                      id="open-calendar-modal-btn"
                    >
                      <Calendar className="w-5 h-5 stroke-[2.5]" />
                      <span>{language === "PT" ? "Agende agora uma conversa ➔" : "Schedule a conversation now ➔"}</span>
                    </button>

                    {/* Secondary action button: Open support WhatsApp */}
                    <a
                      href={supportWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 px-4 font-black rounded-full transition-all duration-200 border border-white/20 hover:border-brand-yellow hover:text-brand-yellow text-white text-center text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                      id="contact-support-btn"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]/20" />
                      <span>{language === "PT" ? "Fale com nossa equipe pelo WhatsApp" : "Talk to our team on WhatsApp"}</span>
                    </a>
                  </div>

                  {/* Ambient indicator */}
                  <p className="text-[10px] text-center text-gray-500 font-semibold tracking-wide pt-1">
                    {language === "PT" 
                      ? "Agende de forma 100% segura usando nossa infraestrutura certificada de investimentos." 
                      : "Schedule completely securely using our certified investment infrastructure."
                    }
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Popup Modal */}
      <CalendarModal
        isOpen={isCalendarModalOpen}
        onClose={() => setIsCalendarModalOpen(false)}
        calendarUrl={calendarUrl}
      />

      {/* PopUp on submit */}
      <SuccessModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setActiveWhatsappUrl("");
        }}
        clientName="" // Conditional styling handles blank beautifully now
        isSuccess={true}
        whatsappUrl={activeWhatsappUrl}
        meetingDetails={null}
      />
    </>
  );
}
