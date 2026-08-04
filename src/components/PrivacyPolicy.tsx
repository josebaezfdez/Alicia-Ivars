import { Language } from "../types";
import { translations } from "../translations";
import { X, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface PrivacyPolicyProps {
  currentLang: Language;
  onClose: () => void;
}

export default function PrivacyPolicy({ currentLang, onClose }: PrivacyPolicyProps) {
  const t = translations[currentLang].privacy;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100 z-10 font-sans"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-2 text-slate-900">
            <ShieldCheck className="w-5 h-5 text-amber-600" />
            <h3 className="font-serif text-lg font-bold">
              {t.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6 text-sm text-slate-600 leading-relaxed font-sans">
          <p className="font-medium text-slate-800">{t.intro}</p>

          {/* Responsible Card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-slate-700 space-y-2">
            <h4 className="font-serif text-base font-bold text-slate-900 mb-3">
              {t.responsible.title}
            </h4>
            <p className="text-xs font-semibold">{t.responsible.name}</p>
            <p className="text-xs font-semibold">{t.responsible.dni}</p>
            <p className="text-xs font-semibold">{t.responsible.email}</p>
            <p className="text-xs font-semibold leading-relaxed">{t.responsible.address}</p>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-slate-900">
                {t.section1Title}
              </h4>
              <p>{t.section1Text}</p>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-slate-900">
                {t.section2Title}
              </h4>
              <p>{t.section2Text}</p>
              <ul className="space-y-1.5 pt-2">
                {t.section2Rights.map((right, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 flex-shrink-0" />
                    <span>{right}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs italic pt-2 text-slate-500 leading-relaxed">
                {t.section2RightsFooter}
              </p>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-slate-900">
                {t.section3Title}
              </h4>
              <p>{t.section3Text}</p>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-slate-900">
                {t.section4Title}
              </h4>
              <p>{t.section4Text}</p>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-slate-900">
                {t.section5Title}
              </h4>
              <p>{t.section5Text}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="py-2 px-6 bg-slate-900 hover:bg-amber-750 text-white font-semibold text-xs rounded-xl cursor-pointer transition-colors"
          >
            {currentLang === "es" ? "Cerrar" : currentLang === "en" ? "Close" : "Schließen"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
