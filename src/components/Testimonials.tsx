import { useState, useEffect, useRef } from "react";
import { Language } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: {
    es: string;
    en: string;
    de: string;
  };
  location: string;
  rating: number;
  text: {
    es: string;
    en: string;
    de: string;
  };
}

interface TestimonialsProps {
  currentLang: Language;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Maribel Sastre",
    role: {
      es: "Propietaria de Comercio Local",
      en: "Local Business Owner",
      de: "Inhaberin eines lokalen Geschäfts"
    },
    location: "Els Poblets",
    rating: 5,
    text: {
      es: "Excelente profesional. Gestiona todos los seguros de nuestra empresa familiar y no podemos estar más tranquilos. Transparente, rápida ante cualquier duda y siempre buscando la opción que mejor se adapta a nosotros. ¡100% recomendable!",
      en: "Excellent professional. She manages all the insurance policies for our family business, and we couldn't be more at peace. Transparent, quick to resolve any doubts, and always looking for the option that suits us best. 100% recommended!",
      de: "Hervorragende Fachkraft. Sie verwaltet alle Versicherungen unseres Familienunternehmens, und wir könnten nicht beruhigter sein. Transparent, schnell bei Fragen und immer auf der Suche nach der Option, die am besten zu uns passt. Zu 100 % zu empfehlen!"
    }
  },
  {
    id: 2,
    name: "Dieter & Monika Weber",
    role: {
      es: "Residentes / Jubilados",
      en: "Residents / Retirees",
      de: "Residenten / Ruheständler"
    },
    location: "Dénia",
    rating: 5,
    text: {
      es: "Desde hace años nos sentimos muy bien atendidos por Alicia Ivars. Ha optimizado nuestros seguros de casa y coche. El trato personalizado y profesional nos da mucha seguridad. ¡Muy competente y cercana!",
      en: "For years we have felt extremely well looked after by Alicia Ivars. She has optimized our home and car insurance. The personalized and professional service gives us great security. Very competent and friendly!",
      de: "Seit Jahren fühlen wir uns bei Alicia Ivars bestens aufgehoben. Sie hat unsere Haus- und Autoversicherungen optimiert. Der persönliche und professionelle Service gibt uns große Sicherheit. Sehr kompetent und freundlich!"
    }
  },
  {
    id: 3,
    name: "John & Sarah Green",
    role: {
      es: "Residentes Extranjeros",
      en: "Foreign Residents",
      de: "Ausländische Einwohner"
    },
    location: "Els Poblets",
    rating: 5,
    text: {
      es: "¡Alicia nos ha ayudado muchísimo! Cuando nos mudamos a Els Poblets, gestionó nuestro seguro médico privado y el seguro de hogar de forma impecable. Su inglés es perfecto y sus consejos son honestos y claros.",
      en: "Alicia has been incredibly helpful! When we moved to Els Poblets, she managed our private health and home insurance seamlessly. Her English is perfect, and her advice is always honest and clear.",
      de: "Alicia war unglaublich hilfreich! Als wir nach Els Poblets zogen, hat sie unsere private Kranken- und Hausratversicherung nahtlos geregelt. Ihr Englisch ist perfekt und ihre Beratung ist immer ehrlich und klar."
    }
  },
  {
    id: 4,
    name: "Carlos Mengual",
    role: {
      es: "Cliente Particular",
      en: "Private Client",
      de: "Privatkunde"
    },
    location: "Ondara",
    rating: 5,
    text: {
      es: "El trato personalizado de Alicia marca la diferencia. Tuve un siniestro en casa y se encargó de tramitar todo con la compañía de forma súper ágil. Es un alivio tener una corredora de seguros en quien confiar plenamente.",
      en: "Alicia's personalized service makes all the difference. I had a claim at home, and she took care of processing everything with the company incredibly quickly. It is a relief to have an insurance broker you can fully trust.",
      de: "Der persönliche Service von Alicia macht den entscheidenden Unterschied. Ich hatte einen Schaden zu Hause, und sie hat die gesamte Abwicklung mit der Gesellschaft extrem schnell übernommen. Es ist eine Erleichterung, eine Versicherungsmaklerin zu haben, der man voll vertrauen kann."
    }
  },
  {
    id: 5,
    name: "Esther Signes",
    role: {
      es: "Arrendataria Particular",
      en: "Private Tenant",
      de: "Privatmieterin"
    },
    location: "Els Poblets",
    rating: 5,
    text: {
      es: "Muy contenta con el servicio. Alicia me asesoró con el seguro de impago de alquiler y hogar para mi piso. Explicaciones muy claras, sin letra pequeña y una atención excelente. Muy profesional.",
      en: "Very happy with the service. Alicia advised me on the non-payment rent and home insurance for my flat. Very clear explanations, no small print, and excellent customer service. Very professional.",
      de: "Sehr zufrieden mit dem Service. Alicia hat mich bezüglich der Mietausfall- und Hausratversicherung für meine Wohnung beraten. Sehr klare Erklärungen, kein Kleingedrucktes und hervorragender Kundenservice. Sehr professionell."
    }
  }
];

const tTestimonials = {
  es: {
    title: "La voz de nuestros clientes",
    subtitle: "Opiniones reales de personas y empresas locales que confían diariamente en nuestro asesoramiento independiente.",
    viewMore: "Ver más reseñas reales en Google",
  },
  en: {
    title: "What our clients say",
    subtitle: "Real reviews from local families and businesses who trust our independent advice every day.",
    viewMore: "View more real reviews on Google",
  },
  de: {
    title: "Was unsere Kunden sagen",
    subtitle: "Echte Bewertungen von lokalen Familien und Unternehmen, die täglich unserer unabhängigen Beratung vertrauen.",
    viewMore: "Mehr echte Bewertungen auf Google ansehen",
  }
};

export default function Testimonials({ currentLang }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Ensure index stays in valid range when window resizes
  useEffect(() => {
    const maxIndex = Math.max(0, testimonialsData.length - visibleCards);
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [visibleCards, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    const maxIndex = Math.max(0, testimonialsData.length - visibleCards);
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const isAtStart = currentIndex === 0;
  const isAtEnd = currentIndex >= Math.max(0, testimonialsData.length - visibleCards);
  const t = tTestimonials[currentLang];

  return (
    <section id="testimonials-section" className="py-24 bg-white border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header section with heading and nav controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <span className="text-amber-600 font-bold uppercase tracking-[0.25em] text-[10px] font-sans">
              {currentLang === "es" ? "Testimonios" : currentLang === "en" ? "Testimonials" : "Kundenbewertungen"}
            </span>
            <h2 id="testimonials-heading" className="font-serif text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              {t.title}
            </h2>
            <p className="text-slate-500 font-sans text-sm leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Slider controls */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              id="btn-prev-testimonial"
              onClick={handlePrev}
              disabled={isAtStart}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                isAtStart
                  ? "border-slate-100 text-slate-300 cursor-not-allowed"
                  : "border-slate-200 text-slate-700 hover:border-amber-600 hover:text-amber-600 hover:bg-amber-50/30"
              }`}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="btn-next-testimonial"
              onClick={handleNext}
              disabled={isAtEnd}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                isAtEnd
                  ? "border-slate-100 text-slate-300 cursor-not-allowed"
                  : "border-slate-200 text-slate-700 hover:border-amber-600 hover:text-amber-600 hover:bg-amber-50/30"
              }`}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div ref={containerRef} className="relative w-full">
          <div className="overflow-hidden -mx-4 px-4 py-2">
            <motion.div
              className="flex gap-6"
              animate={{
                x: `calc(-${currentIndex * (100 / visibleCards)}% - ${currentIndex * (24 * (visibleCards - 1) / visibleCards)}px)`
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonialsData.map((item) => (
                <div
                  key={item.id}
                  className="flex-shrink-0"
                  style={{
                    width: `calc(${100 / visibleCards}% - ${(24 * (visibleCards - 1)) / visibleCards}px)`
                  }}
                >
                  <div
                    id={`testimonial-card-${item.id}`}
                    className="h-full bg-slate-50 border border-slate-100 rounded-2xl p-8 flex flex-col justify-between hover:shadow-md hover:border-slate-200/60 transition-all duration-300 group"
                  >
                    <div className="space-y-6">
                      {/* Quote icon and star ratings */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                          ))}
                        </div>
                        <Quote className="w-8 h-8 text-amber-600/10 group-hover:text-amber-600/20 transition-colors" />
                      </div>

                      {/* Content text */}
                      <p className="text-slate-600 text-sm font-sans leading-relaxed italic">
                        "{item.text[currentLang]}"
                      </p>
                    </div>

                    {/* Author Details */}
                    <div className="mt-8 pt-6 border-t border-slate-200/60 flex items-center justify-between">
                      <div>
                        <h4 className="font-serif text-sm font-bold text-slate-900 leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-slate-500 text-[11px] font-sans mt-0.5">
                          {item.role[currentLang]} • <span className="text-slate-400">{item.location}</span>
                        </p>
                      </div>
                      <div className="w-7 h-7 bg-amber-600/5 rounded-full flex items-center justify-center border border-amber-600/10">
                        <span className="text-[10px] text-amber-700 font-bold font-serif uppercase tracking-wider">G</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Indicator dots for mobile/tablets */}
          <div className="flex justify-center gap-1.5 mt-8">
            {[...Array(testimonialsData.length - visibleCards + 1)].map((_, i) => (
              <button
                key={i}
                id={`dot-testimonial-${i}`}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === i ? "w-6 bg-amber-600" : "w-1.5 bg-slate-200 hover:bg-slate-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Call to action: Direct link to Google Profile */}
        <div className="mt-16 text-center">
          <a
            id="google-reviews-link"
            href="https://share.google/l5KwybReBQS8TU4Zk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 hover:bg-amber-50/50 border border-slate-200/60 hover:border-amber-600/30 rounded-full text-slate-700 hover:text-amber-900 font-sans font-semibold text-xs tracking-wide transition-all duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t.viewMore}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
