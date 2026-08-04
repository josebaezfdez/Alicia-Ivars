import { Language } from "../types";
import { translations } from "../translations";
import { MessageSquare, X, Send, ShieldCheck, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef, FormEvent } from "react";
import aliciaProfile from "../Alicia 2.jpg";

interface WhatsappWidgetProps {
  currentLang: Language;
}

const widgetTranslations = {
  es: {
    agentName: "Alicia Ivars",
    agentRole: "Asesora Independiente",
    statusText: "En línea • suele responder al instante",
    welcomeMsg: "¡Hola! 👋 Soy Alicia. ¿Te ayudo a encontrar el seguro ideal para ti o tu empresa? Pregúntame lo que necesites sin compromiso.",
    quickOptionsTitle: "¿En qué puedo ayudarte?",
    quickOptions: [
      { label: "🚗 Presupuesto de Coche", text: "Hola Alicia, me gustaría solicitar un presupuesto para un seguro de coche." },
      { label: "🏡 Seguro de Hogar", text: "Hola Alicia, quiero información para asegurar mi vivienda." },
      { label: "💼 Seguros de Comercio/Pyme", text: "Hola Alicia, necesito asesoramiento de seguros para mi negocio." },
      { label: "🔑 Alquiler de Vehículos", text: "Hola Alicia, me interesa alquilar un coche en Els Poblets." }
    ],
    placeholderText: "Escribe un mensaje...",
    buttonText: "Iniciar chat en WhatsApp",
    footerText: "Canal oficial • Albroksa Els Poblets"
  },
  en: {
    agentName: "Alicia Ivars",
    agentRole: "Independent Advisor",
    statusText: "Online • usually replies instantly",
    welcomeMsg: "Hello! 👋 I'm Alicia. Can I help you find the ideal insurance for you or your business? Ask me anything with no obligation.",
    quickOptionsTitle: "How can I help you?",
    quickOptions: [
      { label: "🚗 Car Insurance Quote", text: "Hello Alicia, I would like to request a quote for car insurance." },
      { label: "🏡 Home Insurance Info", text: "Hello Alicia, I'd like info about securing my home." },
      { label: "💼 Business Insurance", text: "Hello Alicia, I need insurance advice for my company." },
      { label: "🔑 Vehicle Rental", text: "Hello Alicia, I'm interested in renting a car in Els Poblets." }
    ],
    placeholderText: "Type a message...",
    buttonText: "Start chat on WhatsApp",
    footerText: "Official channel • Albroksa Els Poblets"
  },
  de: {
    agentName: "Alicia Ivars",
    agentRole: "Unabhängige Beraterin",
    statusText: "Aktiv • antwortet in der Regel sofort",
    welcomeMsg: "Hallo! 👋 Ich bin Alicia. Kann ich Ihnen helfen, den idealen Schutz für Sie oder Ihr Unternehmen zu finden? Fragen Sie mich gerne unverbindlich.",
    quickOptionsTitle: "Wie kann ich Ihnen helfen?",
    quickOptions: [
      { label: "🚗 Kfz-Versicherungsangebot", text: "Hallo Alicia, ich hätte gerne ein Angebot für eine Autoversicherung." },
      { label: "🏡 Wohngebäude- & Hausrat", text: "Hallo Alicia, ich benötige Informationen zur Absicherung meines Hauses." },
      { label: "💼 Gewerbeversicherungen", text: "Hallo Alicia, ich brauche eine unabhängige Beratung für mein Unternehmen." },
      { label: "🔑 Mietwagen anfragen", text: "Hallo Alicia, ich interessiere mich für eine Autovermietung in Els Poblets." }
    ],
    placeholderText: "Schreiben Sie eine Nachricht...",
    buttonText: "WhatsApp-Chat starten",
    footerText: "Offizieller Kanal • Albroksa Els Poblets"
  }
};

export default function WhatsappWidget({ currentLang }: WhatsappWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotificationBadge, setShowNotificationBadge] = useState(false);
  const [customText, setCustomText] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const wt = widgetTranslations[currentLang] || widgetTranslations.es;
  const tGlobal = translations[currentLang]?.whatsapp || { message: "Hola, Alicia!" };

  // Set formatted current time
  useEffect(() => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    setCurrentTime(`${hours}:${minutes}`);
  }, []);

  useEffect(() => {
    // Show notification badge after 6 seconds to grab user attention
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowNotificationBadge(true);
      }
    }, 6000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleOpenWidget = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setShowNotificationBadge(false);
    }
  };

  const getWhatsappUrl = (messageText: string) => {
    const whatsappNumber = "34644618632";
    const encodedText = encodeURIComponent(messageText || tGlobal.message);
    return `https://wa.me/${whatsappNumber}?text=${encodedText}`;
  };

  const handleCustomSend = (e: FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    window.open(getWhatsappUrl(customText), "_blank", "noopener,noreferrer");
    setCustomText("");
    setIsOpen(false);
  };

  const handleQuickOptionClick = (text: string) => {
    window.open(getWhatsappUrl(text), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans select-none"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="w-[360px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-150 overflow-hidden flex flex-col z-50 mb-1"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between relative border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={aliciaProfile}
                    alt={wt.agentName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-amber-500/85"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm tracking-wide text-amber-500 flex items-center gap-1.5">
                    {wt.agentName}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-300 font-medium tracking-wide">
                      {wt.agentRole}
                    </span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 font-extrabold uppercase tracking-widest">
                      {currentLang === "es" ? "Aseguradora" : currentLang === "en" ? "Broker" : "Maklerin"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body Container with WhatsApp Grid Background */}
            <div
              className="bg-[#efeae2] p-4 space-y-4 max-h-[350px] overflow-y-auto relative"
              style={{
                backgroundImage: `radial-gradient(rgba(0,0,0,0.06) 1.5px, transparent 1.5px)`,
                backgroundSize: "20px 20px"
              }}
            >
              {/* Info Disclaimer Badge */}
              <div className="flex justify-center">
                <div className="bg-white/80 backdrop-blur-xs text-slate-500 text-[10px] font-semibold px-2.5 py-1 rounded-md shadow-xs border border-slate-200/50 flex items-center gap-1 font-sans">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{currentLang === "es" ? "Protección de datos garantizada" : currentLang === "en" ? "Data privacy guaranteed" : "Datenschutz garantiert"}</span>
                </div>
              </div>

              {/* Agent Message Bubble */}
              <div className="flex items-start gap-2 max-w-[85%]">
                <div className="bg-white text-slate-800 rounded-2xl rounded-tl-xs p-3.5 shadow-sm text-xs leading-relaxed border border-slate-200/30 font-sans relative">
                  <p className="pr-4">{wt.welcomeMsg}</p>
                  <span className="block text-right text-[9px] text-slate-400 mt-1 font-medium">
                    {currentTime}
                  </span>
                </div>
              </div>

              {/* Quick Actions Title */}
              <div className="pt-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1 font-sans">
                  {wt.quickOptionsTitle}
                </span>

                {/* Quick Action Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {wt.quickOptions.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickOptionClick(opt.text)}
                      className="bg-white hover:bg-amber-50 hover:border-amber-500 text-slate-700 hover:text-amber-900 text-[11px] font-medium py-1.5 px-3 rounded-full border border-slate-200 shadow-2xs transition-all duration-200 cursor-pointer flex items-center text-left"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Custom message Input Form */}
            <form onSubmit={handleCustomSend} className="bg-slate-50 p-3 border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder={wt.placeholderText}
                aria-label={wt.placeholderText}
                className="flex-1 bg-white border border-slate-200 hover:border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 rounded-xl px-3 py-2 text-xs focus:outline-none transition-all font-sans text-slate-800"
              />
              <button
                type="submit"
                disabled={!customText.trim()}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  customText.trim()
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer shadow-sm shadow-emerald-500/25"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
                aria-label="Send custom WhatsApp message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Bottom Footer */}
            <div className="bg-slate-100 px-4 py-2 border-t border-slate-150 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-sans font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{wt.footerText}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <div className="relative">
        {/* Ambient Ring Glow */}
        <div className="absolute inset-0 bg-emerald-500/25 rounded-full blur-md animate-ping" />

        {/* Floating Button with custom SVG */}
        <motion.button
          id="whatsapp-widget-btn"
          onClick={handleOpenWidget}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all cursor-pointer border relative z-10 ${
            isOpen
              ? "bg-slate-900 hover:bg-slate-800 text-amber-500 border-slate-800"
              : "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-400/25"
          }`}
          aria-label="Open chat with Alicia"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageCircle className="w-7 h-7" />
          )}
        </motion.button>

        {/* Live Notification Dot/Badge */}
        {showNotificationBadge && !isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-amber-500 border-2 border-white rounded-full flex items-center justify-center text-[8px] font-extrabold text-slate-950 animate-bounce shadow-md z-25">
            1
          </span>
        )}
      </div>
    </div>
  );
}
