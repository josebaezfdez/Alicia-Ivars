import { useState, useEffect } from "react";
import { Language } from "./types";
import { translations } from "./translations";
import Header from "./components/Header";
import Particulares from "./components/Particulares";
import Empresas from "./components/Empresas";
import CarRental from "./components/CarRental";
import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import PrivacyPolicy from "./components/PrivacyPolicy";
import WhatsappWidget from "./components/WhatsappWidget";
import Testimonials from "./components/Testimonials";
import { Shield, Check, Phone, Mail, MapPin, ArrowRight, ArrowUpRight, HelpCircle, FileText, Building, Car, Facebook, Linkedin, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import alicia2 from "./Alicia 2.jpg";
import logoAliNaranja from "./logo-ali-naranja.png";

export default function App() {
  // Persistent language selector (Spanish by default)
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem("alivars_lang");
    if (saved === "es" || saved === "en" || saved === "de") {
      return saved;
    }
    return "es";
  });

  const [activeSection, setActiveSection] = useState<string>("home");
  const [prefilledInsurance, setPrefilledInsurance] = useState<string>("");
  const [showPrivacy, setShowPrivacy] = useState(false);

  // Persistence handler
  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    localStorage.setItem("alivars_lang", lang);
  };

  // Scroll to top on section navigate
  const handleNavigate = (section: string) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle CTA navigations to contact with specific insurance name prefilled
  const handleNavigateToContact = (insuranceName: string) => {
    setPrefilledInsurance(insuranceName);
    setActiveSection("contacto");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = translations[currentLang];

  // Dynamic Multilingual SEO, Open Graph, Twitter, and JSON-LD structured data handler
  useEffect(() => {
    // 1. Update Document Language
    document.documentElement.lang = currentLang;

    // 2. Define Localized Metadata Definitions
    const seoMeta = {
      es: {
        title: "Alicia Ivars | Correduría de Seguros en Els Poblets y La Marina Alta",
        desc: "Asesoramiento de seguros honesto e independiente en Els Poblets y La Marina Alta. Seguros de hogar, auto, salud, comercios y pymes con las mejores compañías en España."
      },
      en: {
        title: "Alicia Ivars | Independent Insurance Broker in Els Poblets & La Marina Alta",
        desc: "Honest and independent insurance advice in Els Poblets and La Marina Alta. Home, car, health, and business insurance with the top companies in Spain."
      },
      de: {
        title: "Alicia Ivars | Unabhängige Versicherungsmaklerin in Els Poblets & La Marina Alta",
        desc: "Ehrliche und unabhängige Versicherungsberatung in Els Poblets und La Marina Alta. Haus-, Auto-, Kranken- und Geschäftsversicherungen bei den besten Gesellschaften in Spanien."
      }
    };

    const currentSeo = seoMeta[currentLang] || seoMeta.es;

    // 3. Update Title & Standard Meta Tags dynamically
    document.title = currentSeo.title;

    const updateMetaTag = (selector: string, attributeName: string, value: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        if (selector.includes("property")) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) element.setAttribute("property", prop);
        } else if (selector.includes("name")) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) element.setAttribute("name", name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attributeName, value);
    };

    updateMetaTag('meta[name="description"]', "content", currentSeo.desc);
    updateMetaTag('meta[property="og:title"]', "content", currentSeo.title);
    updateMetaTag('meta[property="og:description"]', "content", currentSeo.desc);
    updateMetaTag('meta[name="twitter:title"]', "content", currentSeo.title);
    updateMetaTag('meta[name="twitter:description"]', "content", currentSeo.desc);

    // 4. Update JSON-LD Structured Data Schema
    const existingScript = document.getElementById("jsonld-seo");
    if (existingScript) existingScript.remove();

    const script = document.createElement("script");
    script.id = "jsonld-seo";
    script.type = "application/ld+json";

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "InsuranceAgency",
      "name": currentLang === "es" 
        ? "Alicia Ivars - Correduría de Seguros Independiente" 
        : currentLang === "en" 
        ? "Alicia Ivars - Independent Insurance Brokerage" 
        : "Alicia Ivars - Unabhängige Versicherungsmaklerin",
      "description": currentSeo.desc,
      "image": "https://www.alivars.com/og-image.jpg",
      "@id": "https://www.alivars.com/#agency",
      "url": "https://www.alivars.com",
      "telephone": "+34644618632",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Calle Mayor 34 Bajo",
        "addressLocality": "Els Poblets",
        "postalCode": "03779",
        "addressRegion": "Alicante",
        "addressCountry": "ES"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 38.84882,
        "longitude": 0.01602
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "19:00"
      },
      "sameAs": [
        "https://wa.me/34644618632"
      ]
    };

    script.text = JSON.stringify(localBusinessSchema);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById("jsonld-seo");
      if (s) s.remove();
    };
  }, [currentLang]);

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-amber-100 selection:text-amber-900">
      {/* Premium Sticky/Floating Navigation Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Container */}
      <main className={`flex-grow transition-all duration-300 ${activeSection === "home" ? "pt-0" : "pt-24 md:pt-28"}`}>
        <AnimatePresence mode="wait">
          {activeSection === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Prominent Immersive Full Screen Hero with dark-overlay for perfect readability contrast */}
              <section
                id="hero-section"
                className="relative min-h-[95vh] md:min-h-screen flex items-center bg-slate-950 text-white overflow-hidden pt-24 md:pt-28 lg:pt-0"
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={alicia2}
                    alt={t.hero.bannerAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-25"
                  />
                  {/* Elegant left-to-right gradient to guarantee high-contrast text legibility on the left */}
                  <div className="absolute inset-y-0 left-0 w-full md:w-2/3 bg-gradient-to-r from-slate-950/95 via-slate-950/60 to-transparent" />
                  
                  {/* Full screen dark tint overlay for uniform depth */}
                  <div className="absolute inset-0 bg-slate-950/30" />
                  
                  {/* Clean bottom-to-top gradient properly anchored to the bottom to transition into the next dark section */}
                  <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
                </div>

                <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-8 space-y-6">
                    <motion.span
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="inline-block px-4 py-1.5 bg-amber-600/10 border border-amber-600/20 rounded-sm text-amber-600 text-[10px] font-bold uppercase tracking-[0.25em] font-sans"
                    >
                      {t.hero.subtitle}
                    </motion.span>
                    <motion.h1
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-tight text-white"
                    >
                      {currentLang === "es" ? (
                        <>Asesoramiento de seguros <br/><span className="italic font-light text-amber-500">honesto e independiente</span></>
                      ) : currentLang === "en" ? (
                        <>Honest & independent <br/><span className="italic font-light text-amber-500">insurance advice</span></>
                      ) : (
                        <>Ehrliche & unabhängige <br/><span className="italic font-light text-amber-500">Versicherungsberatung</span></>
                      )}
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed font-sans"
                    >
                      {t.hero.description}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="pt-4 flex flex-col sm:flex-row gap-4"
                    >
                      <button
                        onClick={() => handleNavigate("particulares")}
                        className="py-4 px-8 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-lg shadow-amber-600/20 cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 group"
                      >
                        <span>{t.hero.ctaPrimary}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button
                        onClick={() => handleNavigate("contacto")}
                        className="py-4 px-8 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white font-bold text-xs uppercase tracking-widest rounded-full cursor-pointer transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span>{t.hero.ctaSecondary}</span>
                      </button>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Trust Section: La tranquilidad que compartimos */}
              <section id="trust-section" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left content description */}
                    <div className="lg:col-span-7 space-y-6">
                      <span className="text-amber-600 font-bold uppercase tracking-[0.25em] text-[10px] font-sans">
                        {currentLang === "es" ? "Por qué Alicia Ivars" : currentLang === "en" ? "Why Alicia Ivars" : "Warum Alicia Ivars"}
                      </span>
                      <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                        {t.trust.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
                        {t.trust.text1}
                      </p>
                      <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
                        {t.trust.text2}
                      </p>
                      <p className="text-slate-600 leading-relaxed font-sans text-sm md:text-base">
                        {t.trust.text3}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                        {t.trust.points.map((pt, idx) => (
                          <div key={idx} className="flex items-start gap-2.5">
                            <div className="w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-amber-700" />
                            </div>
                            <span className="text-slate-700 text-xs font-semibold leading-relaxed">
                              {pt}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right side stats badges */}
                    <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-600/10 rounded-2xl flex items-center justify-center text-amber-700 font-serif text-xl font-bold">
                          1
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold text-slate-950">
                            {t.trust.badge1}
                          </h4>
                          <p className="text-slate-500 text-xs font-sans">
                            {t.trust.badge1Sub}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-600/10 rounded-2xl flex items-center justify-center text-emerald-700 font-serif text-xl font-bold">
                          2
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold text-slate-950">
                            {t.trust.badge2}
                          </h4>
                          <p className="text-slate-500 text-xs font-sans">
                            {t.trust.badge2Sub}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-900/10 rounded-2xl flex items-center justify-center text-slate-950 font-serif text-xl font-bold">
                          3
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold text-slate-950">
                            {t.trust.badge3}
                          </h4>
                          <p className="text-slate-500 text-xs font-sans">
                            {t.trust.badge3Sub}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* High-level previews driving user to dedicated sections */}
              <section id="services-preview" className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">
                      {currentLang === "es" ? "Nuestros Ramos de Especialización" : currentLang === "en" ? "Our Branches of Expertise" : "Unsere Spezialisierungsbereiche"}
                    </h2>
                    <p className="text-slate-500 font-sans text-sm leading-relaxed">
                      {currentLang === "es" ? "Haz clic para acceder a la gama completa y detallada de coberturas adaptadas a tu realidad." : currentLang === "en" ? "Click to view the complete and detailed range of coverages fitted to your reality." : "Klicken Sie hier, um das vollständige und detaillierte Angebot an Deckungen anzuzeigen."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Particulares Preview */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-100 flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-amber-600/10 flex items-center justify-center text-amber-700 mb-6">
                          <Shield className="w-6 h-6" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-slate-950 mb-3">
                          {t.nav.particulares}
                        </h3>
                        <p className="text-slate-600 text-sm font-sans leading-relaxed mb-6">
                          {currentLang === "es" ? "Seguros de hogar, coches, motos, decesos, salud familiar y planes de ahorro futuro." : currentLang === "en" ? "Home, car, bike, life, family health, and future savings plans." : "Hausrat-, Gebäude-, Kfz-, Motorrad-, Krankenzusatz- und Sparversicherungen."}
                        </p>
                      </div>
                      <button
                        onClick={() => handleNavigate("particulares")}
                        className="py-3 px-4 bg-slate-50 hover:bg-amber-50 text-amber-900 hover:text-amber-950 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>{currentLang === "es" ? "Ver particulares" : currentLang === "en" ? "View individual plans" : "Pläne ansehen"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Empresas Preview */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-100 flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-slate-900/10 flex items-center justify-center text-slate-950 mb-6">
                          <Building className="w-6 h-6" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-slate-950 mb-3">
                          {t.nav.empresas}
                        </h3>
                        <p className="text-slate-600 text-sm font-sans leading-relaxed mb-6">
                          {currentLang === "es" ? "Protección de naves, pymes, oficinas, responsabilidad profesional y ciberriesgos." : currentLang === "en" ? "Industrial spaces, SMEs, offices, professional liability, and cyber risks." : "Industriehallen, KMUs, Büros, Haftpflicht und Cyber-Risiken."}
                        </p>
                      </div>
                      <button
                        onClick={() => handleNavigate("empresas")}
                        className="py-3 px-4 bg-slate-50 hover:bg-amber-50 text-amber-900 hover:text-amber-950 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>{currentLang === "es" ? "Ver empresas" : currentLang === "en" ? "View business plans" : "Pläne ansehen"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Car Rental Preview */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-100 flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 flex items-center justify-center text-emerald-800 mb-6">
                          <Car className="w-6 h-6" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-slate-950 mb-3">
                          {t.nav.alquiler}
                        </h3>
                        <p className="text-slate-600 text-sm font-sans leading-relaxed mb-6">
                          {currentLang === "es" ? "Alquiler de coches sin fianzas con recogida y entrega en aeropuertos de Alicante y Valencia." : currentLang === "en" ? "Zero deposit car rentals with drop-off/pickup at Alicante & Valencia." : "Mietwagen ohne Kaution mit Abholung und Rückgabe an Flughäfen."}
                        </p>
                      </div>
                      <button
                        onClick={() => handleNavigate("alquiler")}
                        className="py-3 px-4 bg-slate-50 hover:bg-amber-50 text-amber-900 hover:text-amber-950 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>{currentLang === "es" ? "Ver alquileres" : currentLang === "en" ? "View car rentals" : "Mietwagen ansehen"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Real Customer Testimonials Carousel Section */}
              <Testimonials currentLang={currentLang} />
            </motion.div>
          )}

          {activeSection === "particulares" && (
            <motion.div
              key="particulares"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Particulares
                currentLang={currentLang}
                onNavigateToContact={handleNavigateToContact}
              />
            </motion.div>
          )}

          {activeSection === "empresas" && (
            <motion.div
              key="empresas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Empresas
                currentLang={currentLang}
                onNavigateToContact={handleNavigateToContact}
              />
            </motion.div>
          )}

          {activeSection === "alquiler" && (
            <motion.div
              key="alquiler"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CarRental currentLang={currentLang} />
            </motion.div>
          )}

          {activeSection === "sobre-mi" && (
            <motion.div
              key="sobre-mi"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AboutMe currentLang={currentLang} />
            </motion.div>
          )}

          {activeSection === "contacto" && (
            <motion.div
              key="contacto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Contact
                currentLang={currentLang}
                prefilledInsurance={prefilledInsurance}
                onOpenPrivacy={() => setShowPrivacy(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Footer with SEO Links & Privacy Trigger */}
      <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-800 font-sans text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Column 1: Brand details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={logoAliNaranja}
                  alt="Alicia Ivars Logo"
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-sans">
                {currentLang === "es"
                  ? "Asesoramiento de seguros independiente en Els Poblets y la comarca de La Marina Alta. De la mano del grupo Albroksa."
                  : currentLang === "en"
                  ? "Independent insurance advisory in Els Poblets and the Marina Alta. Supported by Albroksa."
                  : "Unabhängige Versicherungsberatung in Els Poblets und der Region Marina Alta. Unterstützt von Albroksa."}
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/albroksaelspoblets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://es.linkedin.com/in/alicia-ivars-058bb8177"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/alicia_ivars/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-amber-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-serif text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">
                {currentLang === "es" ? "Navegación" : currentLang === "en" ? "Navigation" : "Navigation"}
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => handleNavigate("home")} className="text-slate-400 hover:text-white cursor-pointer transition-colors">
                    {t.nav.home}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate("particulares")} className="text-slate-400 hover:text-white cursor-pointer transition-colors">
                    {t.nav.particulares}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate("empresas")} className="text-slate-400 hover:text-white cursor-pointer transition-colors">
                    {t.nav.empresas}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate("alquiler")} className="text-slate-400 hover:text-white cursor-pointer transition-colors">
                    {t.nav.alquiler}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact details short block */}
            <div>
              <h4 className="font-serif text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">
                {currentLang === "es" ? "Oficina Els Poblets" : currentLang === "en" ? "Els Poblets Office" : "Büro Els Poblets"}
              </h4>
              <ul className="space-y-2 text-xs text-slate-400 font-sans">
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>Calle Mayor, 34 Bajo, Els Poblets</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>+34 644 618 632</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>info@alivars.com</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Legal & compliance trigger button */}
            <div>
              <h4 className="font-serif text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">
                {currentLang === "es" ? "Transparencia Legal" : currentLang === "en" ? "Legal & Compliance" : "Rechtliches"}
              </h4>
              <div className="space-y-3">
                <button
                  onClick={() => setShowPrivacy(true)}
                  className="flex items-center gap-2 py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold rounded-lg cursor-pointer border border-slate-700 transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{t.privacy.trigger}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Alicia Ivars. All rights reserved.</p>
            <p>
              Diseñado con ♥️ por{" "}
              <a
                href="https://contentspace.es/diseno-web"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 underline underline-offset-2 transition-colors"
              >
                Content Space
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Microinteractive Whatsapp Widget */}
      <WhatsappWidget currentLang={currentLang} />

      {/* Privacy compliance modal block */}
      <AnimatePresence>
        {showPrivacy && (
          <PrivacyPolicy
            currentLang={currentLang}
            onClose={() => setShowPrivacy(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
