import React from "react";
import { Check, X, ShieldAlert } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "motion/react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientName: string;
  isSuccess?: boolean;
  whatsappUrl?: string;
  meetingDetails?: {
    dateStr: string;
    time: string;
    timezone: string;
  } | null;
}

export default function SuccessModal({ 
  isOpen, 
  onClose, 
  clientName, 
  isSuccess = true, 
  whatsappUrl,
  meetingDetails
}: SuccessModalProps) {
  const { t, language } = useLanguage();

  // Premium placeholder/default WhatsApp Group link. It can be easily modified in code by the user.
  const whatsappGroupUrl = "https://chat.whatsapp.com/Hzo7g8O9Pqy1xY7N9M4o7G";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-brand-gray border border-white/10 p-6 shadow-2xl z-10 text-center"
            id="success-modal-container"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
              aria-label="Close"
              id="close-success-modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Icon Banner */}
            {isSuccess ? (
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow mb-4">
                <Check className="h-8 w-8" />
              </div>
            ) : (
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 border border-red-500/30 text-red-400 mb-4 animate-shake">
                <ShieldAlert className="h-8 w-8" />
              </div>
            )}

            {/* Title */}
            <h3 className="font-display text-2.5xl font-black text-white mb-2 tracking-tight uppercase" id="success-modal-title">
              {isSuccess 
                ? (language === "PT" ? "SEJA BEM VINDO(A)!" : "WELCOME!")
                : t("modal_error_title")
              }
            </h3>

            {/* Content text */}
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              {isSuccess ? (
                language === "PT" ? (
                  <>
                    É um prazer ter você aqui conosco. Para falar com nosso time, acesse nosso canal exclusivo do WhatsApp.
                  </>
                ) : (
                  <>
                    It is a pleasure to have you here with us. To talk with our team, access our exclusive WhatsApp channel.
                  </>
                )
              ) : (
                <>
                  {t("modal_error_text")}
                </>
              )}
            </p>

            {/* Interactive Schedule Pane */}
            {isSuccess && meetingDetails && (
              <div className="mb-6 bg-white/5 border border-white/5 rounded-xl p-4 text-left space-y-2 text-xs">
                <div className="font-extrabold text-brand-yellow uppercase tracking-widest text-[9px] pb-1 border-b border-white/5">
                  {language === "PT" ? "Detalhes do Agendamento" : "Appointment Overview"}
                </div>
                <div className="flex justify-between items-center text-white">
                  <span className="text-gray-400 font-medium">{language === "PT" ? "Data:" : "Date:"}</span>
                  <span className="font-extrabold text-gray-200">{meetingDetails.dateStr}</span>
                </div>
                <div className="flex justify-between items-center text-white">
                  <span className="text-gray-400 font-medium">{language === "PT" ? "Horário:" : "Time:"}</span>
                  <span className="font-extrabold text-gray-200">{meetingDetails.time}</span>
                </div>
                <div className="flex justify-between items-center text-white">
                  <span className="text-gray-400 font-medium">{language === "PT" ? "Fuso Horário:" : "Timezone:"}</span>
                  <span className="font-extrabold text-gray-200">{meetingDetails.timezone}</span>
                </div>
              </div>
            )}

            {/* Confirm button / Link to WhatsApp */}
            {isSuccess ? (
              <div className="space-y-3">
                <a
                  href={whatsappUrl || whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 px-4 font-black rounded-full transition-all duration-200 shadow-md bg-[#25D366] hover:bg-[#1ebd52] text-white hover:scale-[1.01] active:scale-95 text-center text-xs tracking-wider uppercase font-bold"
                  id="join-whatsapp-group-modal"
                >
                  {language === "PT" ? "Acessar Equipe Prospera ➔" : "Access Prospera Team ➔"}
                </a>
              </div>
            ) : (
              <button
                onClick={onClose}
                className="w-full py-3 font-semibold rounded-lg transition-all duration-200 shadow-md bg-red-500 hover:bg-red-600 text-white hover:shadow-red-500/10 cursor-pointer"
                id="dismiss-success-modal"
              >
                {t("modal_btn_retry")}
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
