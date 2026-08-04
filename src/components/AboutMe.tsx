import { Language } from "../types";
import { translations } from "../translations";
import { motion } from "motion/react";
import { ShieldAlert, Check, Calendar, Award, GraduationCap, MapPin, Sparkles, Building, Quote } from "lucide-react";
import alicia1 from "../Alicia 1.jpg";
import alicia3 from "../Alicia 3.jpg";

interface AboutMeProps {
  currentLang: Language;
}

export default function AboutMe({ currentLang }: AboutMeProps) {
  const t = translations[currentLang].sobreMi;

  return (
    <section id="sobre-mi-section" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-800 font-semibold tracking-wider uppercase text-xs block mb-3"
          >
            {translations[currentLang].nav.sobreMi}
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
            {t.subtitle}
          </motion.p>
        </div>

        {/* Story Columns: Left bio, Right custom credentials panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-slate-700 font-sans text-base leading-relaxed"
          >
            <p className="font-semibold text-lg text-slate-900 font-serif">
              {t.intro}
            </p>
            <p>{t.paragraph1}</p>
            
            {/* Quote design - no purple glow/glass, highly elegant serif quote */}
            <div className="py-6 px-8 bg-slate-50 border-l-4 border-amber-600 rounded-r-2xl my-8 relative">
              <Quote className="absolute right-6 top-6 w-12 h-12 text-slate-100" />
              <p className="font-serif italic text-lg text-slate-800 relative z-10 leading-relaxed">
                {currentLang === "es"
                  ? "La vida te va enseñando qué camino elegir, cuándo apostar por ti misma y cómo enfocar tu energía en aquello que te hace feliz y aporta valor real a tu comunidad."
                  : currentLang === "en"
                  ? "Life teaches you which path to choose, when to bet on yourself, and how to focus your energy on what makes you happy and brings genuine value to your community."
                  : "Das Leben zeigt Ihnen, welchen Weg Sie wählen müssen, wann Sie auf sich selbst setzen sollten und wie Sie Ihre Energie darauf konzentrieren können, was Sie glücklich macht und Ihrer Gemeinschaft echten Mehrwert bringt."}
              </p>
            </div>

            <p>{t.paragraph2}</p>
            <p>{t.paragraph3}</p>
          </motion.div>

          {/* Right Side Column: Collage + Credentials Box */}
          <div className="lg:col-span-5 space-y-8">
            {/* Elegant Responsive Image Collage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="relative group overflow-hidden rounded-2xl border border-slate-200/80 aspect-[3/4] shadow-sm bg-slate-100">
                <img
                  src={alicia3}
                  alt="Alicia Ivars Moncho"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 left-3 text-[10px] font-sans font-bold tracking-widest text-white uppercase bg-slate-950/40 px-2 py-0.5 rounded-sm backdrop-blur-xs">
                  {currentLang === "es" ? "Alicia Ivars" : "About Me"}
                </span>
              </div>
              <div className="relative group overflow-hidden rounded-2xl border border-slate-200/80 aspect-[3/4] shadow-sm bg-slate-100">
                <img
                  src={alicia1}
                  alt="Alicia Ivars en la oficina"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 left-3 text-[10px] font-sans font-bold tracking-widest text-white uppercase bg-slate-950/40 px-2 py-0.5 rounded-sm backdrop-blur-xs">
                  {currentLang === "es" ? "Asesoramiento" : "At Work"}
                </span>
              </div>
            </motion.div>

            {/* Right Credentials Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 shadow-xs space-y-8"
            >
              <div className="text-center pb-6 border-b border-slate-200">
                <h3 className="font-serif text-xl font-bold text-slate-950 mb-1">
                  Alicia Ivars Moncho
                </h3>
                <p className="text-amber-600 text-xs font-bold tracking-wider uppercase font-sans">
                  {currentLang === "es" ? "Corredora Colegiada" : currentLang === "en" ? "Licensed Insurance Broker" : "Zertifizierte Versicherungsmaklerin"}
                </p>
              </div>

              {/* Timelines / Badges */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-600 flex-shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                      {currentLang === "es" ? "Título Oficial de Corredor" : currentLang === "en" ? "Official State Broker Title" : "Staatlich geprüfte Maklerin"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-sans">
                      {currentLang === "es" ? "Aprobado por el Ministerio de Economía. Formación técnica del más alto nivel." : currentLang === "en" ? "Approved by the Ministry of Economy. Premium technical and legal training." : "Zugelassen vom Wirtschaftsministerium. Technische Ausbildung auf höchstem Niveau."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-600 flex-shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                      {currentLang === "es" ? "+ de 8 años de Experiencia Independiente" : currentLang === "en" ? "8+ Years of Independent Experience" : "Über 8 Jahre unabhängige Erfahrung"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-sans">
                      {currentLang === "es" ? "Asesorando y defendiendo los intereses de mis clientes en Els Poblets y la comarca." : currentLang === "en" ? "Advising and defending the interests of my clients in Els Poblets and the region." : "Beratung und Vertretung der Interessen meiner Kunden in Els Poblets und der Region."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-600 flex-shrink-0">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                      Albroksa
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-sans">
                      {currentLang === "es" ? "Respaldo directo de una de las mayores corredurías de España, con más de 15 años." : currentLang === "en" ? "Backed by Albroksa, with over 15 years of industry tenure and massive market leverage." : "Unterstützt von Albroksa, mit über 15 Jahren Markterfahrung und starker Hebelwirkung."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Why choose me grid */}
        <div className="pt-8 border-t border-slate-100">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              {t.whyChooseTitle}
            </h2>
            <p className="text-slate-500 font-sans text-sm">
              {currentLang === "es" ? "Las ventajas de contar con un asesor libre e independiente cerca de ti" : currentLang === "en" ? "The advantages of having a free and independent advisor close to you" : "Die Vorteile eines freien und unabhängigen Beraters in Ihrer Nähe"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.reasons.map((reason, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100/80 hover:bg-amber-50/10 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-6 h-6 rounded-full bg-amber-600/10 border border-amber-600/15 flex items-center justify-center text-amber-700 font-bold text-xs">
                    {idx + 1}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-950">
                    {reason.title}
                  </h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
