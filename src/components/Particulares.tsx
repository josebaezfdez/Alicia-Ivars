import { useState } from "react";
import { Language } from "../types";
import { translations } from "../translations";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Check, Search, HelpCircle, ArrowRight, Home, Key, Heart, GraduationCap, Plane, Sparkles, ChevronDown } from "lucide-react";

interface ParticularesProps {
  currentLang: Language;
  onNavigateToContact: (insuranceName: string) => void;
}

export default function Particulares({ currentLang, onNavigateToContact }: ParticularesProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const t = translations[currentLang].particulares;

  const filteredItems = t.items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const momentIcons = [
    <Key className="w-6 h-6 text-amber-700" />,
    <Home className="w-6 h-6 text-amber-700" />,
    <Heart className="w-6 h-6 text-amber-700" />,
    <Heart className="w-6 h-6 text-emerald-700" />, // Gesundheit
    <GraduationCap className="w-6 h-6 text-amber-700" />,
    <Sparkles className="w-6 h-6 text-amber-700" />,
  ];

  return (
    <section id="particulares-section" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-800 font-semibold tracking-wider uppercase text-xs block mb-3"
          >
            {translations[currentLang].nav.particulares}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6"
          >
            {t.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg leading-relaxed font-sans"
          >
            {t.desc}
          </motion.p>
        </div>

        {/* Moments of life section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-800 mb-4">
              {t.momentsTitle}
            </h2>
            <p className="text-slate-500 font-sans text-sm">
              {t.momentsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.moments.map((moment, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-6">
                    {momentIcons[idx % momentIcons.length]}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mb-3">
                    {moment.title}
                  </h3>
                  <p className="text-slate-600 text-sm font-sans mb-5 leading-relaxed">
                    {moment.desc}
                  </p>

                  <div className="space-y-2 mb-6">
                    {moment.insurance.map((ins, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                        <Check className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                        <span>{ins}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-50">
                  <p className="text-slate-500 text-xs italic leading-relaxed">
                    <span className="font-semibold text-slate-700 not-italic block mb-1">
                      {currentLang === "es" ? "Por qué importa:" : currentLang === "en" ? "Why it matters:" : "Warum es wichtig ist:"}
                    </span>
                    {moment.why}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Insurance Search and Grid */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-800 mb-2">
                {currentLang === "es" ? "Nuestras Soluciones de Seguro" : currentLang === "en" ? "Our Insurance Solutions" : "Unsere Versicherungslösungen"}
              </h2>
              <p className="text-slate-500 font-sans text-sm">
                {currentLang === "es" ? "Explora las pólizas y solicita cotización" : currentLang === "en" ? "Explore policies and request quotes" : "Entdecken Sie Policen und fordern Sie Angebote an"}
              </p>
            </div>

            {/* Search filter */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={currentLang === "es" ? "Buscar seguro..." : currentLang === "en" ? "Search insurance..." : "Versicherung suchen..."}
                aria-label={currentLang === "es" ? "Buscar seguro" : currentLang === "en" ? "Search insurance" : "Versicherung suchen"}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 font-sans transition-all"
              />
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 p-8">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-sans">
                {currentLang === "es" ? "No se encontraron seguros con ese nombre." : currentLang === "en" ? "No insurance found matching that name." : "Keine Versicherung unter diesem Namen gefunden."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    {/* Header Image */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 py-1.5 px-3 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-amber-900 tracking-wider uppercase border border-amber-200">
                        {currentLang === "es" ? "Particular" : currentLang === "en" ? "Personal" : "Privat"}
                      </div>
                    </div>

                    <div className="p-8">
                      <h3 className="font-serif text-xl font-bold text-slate-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm font-sans mb-6 leading-relaxed">
                        {item.fullDesc}
                      </p>

                      {/* Covered Risks list */}
                      {item.risks && item.risks.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-3">
                            {currentLang === "es" ? "Riesgos cubiertos" : currentLang === "en" ? "Covered Risks" : "Abgedeckte Risiken"}
                          </h4>
                          <ul className="space-y-2">
                            {item.risks.map((risk, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                                <span>{risk}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Products / Subtypes list */}
                      {item.products && item.products.length > 0 && (
                        <div>
                          <h4 className="text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-3">
                            {currentLang === "es" ? "Modalidades" : currentLang === "en" ? "Modalities" : "Modalitäten"}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {item.products.map((prod, i) => (
                              <span
                                key={i}
                                className="inline-block px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-[10px] font-medium"
                              >
                                {prod}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-8 pt-0">
                    <button
                      onClick={() => onNavigateToContact(item.title)}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-900 hover:bg-amber-700 text-white font-medium text-sm rounded-xl cursor-pointer transition-colors duration-200"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Call to action mid section banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 mb-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800"
        >
          {/* Subtle background glow to represent boutique branding, keeping brightness constraints compliant */}
          <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 leading-tight">
              {t.ctaSection}
            </h3>
            <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed">
              {t.ctaSectionSub}
            </p>
          </div>
          <div className="relative z-10 flex-shrink-0">
            <button
              onClick={() => onNavigateToContact("Revisión de Seguros Particulares")}
              className="py-3.5 px-6 bg-white text-slate-950 hover:bg-amber-100 font-semibold text-sm rounded-xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 whitespace-nowrap"
            >
              {t.ctaSectionBtn}
            </button>
          </div>
        </motion.div>

        {/* FAQs accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-800 mb-3">
              {currentLang === "es" ? "Preguntas Frecuentes de Particulares" : currentLang === "en" ? "FAQs for Individuals" : "Häufige Fragen zu Privatkunden"}
            </h2>
            <p className="text-slate-500 font-sans text-sm">
              {currentLang === "es" ? "Resolvemos tus dudas sobre el asesoramiento de seguros personales" : currentLang === "en" ? "Answering your doubts on personal insurance advisory" : "Wir beantworten Ihre Fragen zur privaten Versicherungsberatung"}
            </p>
          </div>

          <div className="space-y-4">
            {t.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-serif text-base md:text-lg font-bold text-slate-950 focus:outline-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                      activeFaq === idx ? "rotate-180 text-amber-700" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-slate-50 text-slate-600 text-sm leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
