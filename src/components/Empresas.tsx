import { useState } from "react";
import { Language } from "../types";
import { translations } from "../translations";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Check, Search, HelpCircle, ArrowRight, Building, Truck, Landmark, ShieldCheck, ChevronDown, Award } from "lucide-react";

interface EmpresasProps {
  currentLang: Language;
  onNavigateToContact: (insuranceName: string) => void;
}

export default function Empresas({ currentLang, onNavigateToContact }: EmpresasProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const t = translations[currentLang].empresas;

  const filteredItems = t.items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categoryIcons = [
    <Building className="w-5 h-5 text-amber-700" />,
    <Landmark className="w-5 h-5 text-amber-700" />,
    <Truck className="w-5 h-5 text-amber-700" />,
    <ShieldCheck className="w-5 h-5 text-amber-700" />,
  ];

  return (
    <section id="empresas-section" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-800 font-semibold tracking-wider uppercase text-xs block mb-3"
          >
            {translations[currentLang].nav.empresas}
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

        {/* Introduction block with 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 pb-8 border-b border-slate-100">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900">
              {t.introTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed font-sans">
              {t.introText}
            </p>
            <p className="text-slate-500 text-sm font-sans italic">
              {currentLang === "es"
                ? "El objetivo no es contratar seguros por contratar, sino construir una estrategia de protección útil, proporcionada y revisable en el tiempo."
                : currentLang === "en"
                ? "The goal is not to sign policies just to have them, but to build a useful, proportionate, and periodically revisable protection strategy."
                : "Das Ziel ist nicht, Policen einfach abzuschließen, sondern eine nützliche, angemessene und regelmäßig überprüfbare Schutzstrategie aufzubauen."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 rounded-2xl p-8 border border-slate-100"
          >
            <h3 className="font-serif text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-700" />
              <span>{currentLang === "es" ? "Áreas críticas de análisis" : currentLang === "en" ? "Critical analytical areas" : "Kritische Analysebereiche"}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-amber-600" />
                <span>{currentLang === "es" ? "Instalaciones y naves" : currentLang === "en" ? "Premises & warehouses" : "Gebäude & Hallen"}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-amber-600" />
                <span>{currentLang === "es" ? "Maquinaria y existencias" : currentLang === "en" ? "Machinery & stock" : "Maschinen & Bestände"}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-amber-600" />
                <span>{currentLang === "es" ? "Responsabilidad patronal" : currentLang === "en" ? "Employer liability" : "Arbeitgeberhaftung"}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-amber-600" />
                <span>{currentLang === "es" ? "Ciberseguridad y datos" : currentLang === "en" ? "Cyber security & data" : "Cyber-Security & Daten"}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-amber-600" />
                <span>{currentLang === "es" ? "Vehículos y logística" : currentLang === "en" ? "Vehicles & logistics" : "Fahrzeuge & Logistik"}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-amber-600" />
                <span>{currentLang === "es" ? "Continuidad de ingresos" : currentLang === "en" ? "Business continuity" : "Betriebsfortführung"}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Category widgets */}
        <div className="mb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.categories.map((cat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100/80 hover:bg-amber-50/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center mb-4">
                  {categoryIcons[idx % categoryIcons.length]}
                </div>
                <h3 className="font-serif text-base font-bold text-slate-900 mb-2">
                  {cat.title}
                </h3>
                <p className="text-slate-500 font-sans text-xs leading-relaxed mb-4">
                  {cat.desc}
                </p>
                <button
                  onClick={() => onNavigateToContact(`Consulta sobre ${cat.title}`)}
                  className="text-xs font-bold text-amber-800 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
                >
                  <span>{cat.cta}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Insurance search and dynamic grid */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-800 mb-2">
                {currentLang === "es" ? "Seguros para Empresas y Pymes" : currentLang === "en" ? "Business & SME Insurance" : "Firmen- & KMU-Versicherungen"}
              </h2>
              <p className="text-slate-500 font-sans text-sm">
                {currentLang === "es" ? "Filtra por necesidad o busca el seguro adecuado" : currentLang === "en" ? "Filter by need or search the right policy" : "Nach Bedarf filtern oder die passende Police suchen"}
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
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 font-sans transition-colors"
              />
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100 p-8">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-sans">
                {currentLang === "es" ? "No se encontraron seguros empresariales con ese nombre." : currentLang === "en" ? "No commercial insurance found matching that name." : "Keine Gewerbeversicherung unter diesem Namen gefunden."}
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
                      <div className="absolute top-4 left-4 py-1.5 px-3 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-amber-950 tracking-wider uppercase border border-amber-200">
                        {currentLang === "es" ? "Empresa" : currentLang === "en" ? "Business" : "Gewerbe"}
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
                            {currentLang === "es" ? "Qué ayuda a cubrir" : currentLang === "en" ? "What it helps cover" : "Was es abdecken hilft"}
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
                            {currentLang === "es" ? "Pólizas relacionadas" : currentLang === "en" ? "Related branches" : "Zugehörige Policen"}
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
          className="bg-amber-50 text-slate-900 rounded-3xl p-8 md:p-12 mb-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-amber-100"
        >
          <div className="max-w-2xl relative z-10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-slate-950 leading-tight">
              {t.ctaSection}
            </h3>
            <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
              {t.ctaSectionSub}
            </p>
          </div>
          <div className="relative z-10 flex-shrink-0">
            <button
              onClick={() => onNavigateToContact("Auditoría Gratuita de Seguros de Empresa")}
              className="py-3.5 px-6 bg-slate-900 text-white hover:bg-amber-700 font-semibold text-sm rounded-xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 whitespace-nowrap"
            >
              {t.ctaSectionBtn}
            </button>
          </div>
        </motion.div>

        {/* FAQs accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-800 mb-3">
              {currentLang === "es" ? "Preguntas Frecuentes de Empresas" : currentLang === "en" ? "FAQs for Businesses" : "Häufige Fragen zu Firmenkunden"}
            </h2>
            <p className="text-slate-500 font-sans text-sm">
              {currentLang === "es" ? "Resolvemos tus dudas sobre seguros comerciales, ciberriesgos y responsabilidades" : currentLang === "en" ? "Answering your queries regarding commercial insurance, cyber risk, and liabilities" : "Wir beantworten Ihre Fragen zu gewerblichen Versicherungen, Cyber-Risiken und Haftungen"}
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
