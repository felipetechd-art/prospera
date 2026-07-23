import React from "react";
import { X, Calendar } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "motion/react";

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  calendarUrl: string;
}

export default function CalendarModal({ isOpen, onClose, calendarUrl }: CalendarModalProps) {
  const { language } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-4xl h-[88vh] sm:h-[82vh] overflow-hidden rounded-2xl bg-[#0b0c0d] border border-white/10 p-5 sm:p-6 shadow-2xl z-10 flex flex-col"
            id="calendar-modal-container"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5 shrink-0">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-yellow" />
                <h3 className="font-display text-sm sm:text-base font-black text-white tracking-wider uppercase" id="calendar-modal-title">
                  {language === "PT" ? "Agende uma conversa aqui" : "Schedule a conversation here"}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer p-1 rounded-full hover:bg-white/5"
                aria-label="Close"
                id="close-calendar-modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Iframe content - optimized scrollable container */}
            <div className="flex-grow w-full rounded-xl overflow-hidden border border-white/10 bg-white relative shadow-2xl mt-4">
              <iframe
                src={calendarUrl}
                className="w-full h-full border-none select-none scrollbar-thin"
                title="Agendamento Programa Prospera"
                referrerPolicy="no-referrer"
                style={{
                  height: "100%",
                  width: "100%",
                  overflowY: "auto"
                }}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
