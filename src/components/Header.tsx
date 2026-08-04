import { useState, useEffect } from "react";
import { Language } from "../types";
import { translations } from "../translations";
import { Shield, Menu, X, Globe, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import logoSinFondo from "../logo-sin-fondo.png";

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Header({
  currentLang,
  onLanguageChange,
  activeSection,
  onNavigate,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const t = translations[currentLang].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: t.home },
    { id: "particulares", label: t.particulares },
    { id: "empresas", label: t.empresas },
    { id: "alquiler", label: t.alquiler },
    { id: "sobre-mi", label: t.sobreMi },
    { id: "contacto", label: t.contacto },
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "de", label: "Deutsch", flag: "🇩🇪" },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  const currentLangObj = languages.find((l) => l.code === currentLang);

  const isHeaderLight = isScrolled || activeSection !== "home";

  return (
    <header
      id="main-header"
      className={`fixed z-50 transition-all duration-300 left-4 right-4 md:left-8 md:right-8 max-w-7xl mx-auto rounded-2xl ${
        isHeaderLight
          ? "top-4 bg-white/95 backdrop-blur-md shadow-md border border-slate-200/50 py-3 px-4 md:px-6"
          : "top-6 bg-slate-950/20 backdrop-blur-xs border border-white/10 py-4 px-4 md:px-6"
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Logo / Brand Name */}
        <button
          id="logo-button"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <img
            src={logoSinFondo}
            alt="Alicia Ivars Logo"
            referrerPolicy="no-referrer"
            className={`h-10 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
              isHeaderLight ? "" : "brightness-0 invert"
            }`}
          />
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1 font-sans">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer relative py-2 ${
                activeSection === item.id
                  ? isHeaderLight
                    ? "text-amber-600"
                    : "text-amber-500"
                  : isHeaderLight
                  ? "text-slate-600 hover:text-slate-900"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className={`absolute bottom-0 left-3 right-3 h-[2px] ${
                    isHeaderLight ? "bg-amber-600" : "bg-amber-500"
                  }`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Utility / Languages */}
        <div id="utility-nav" className="hidden lg:flex items-center gap-4">
          {/* Direct Flag Language Selector */}
          <div className={`flex items-center gap-1 p-1 rounded-xl border ${
            isHeaderLight
              ? "bg-slate-50 border-slate-200/80"
              : "bg-white/10 border-white/20"
          }`}>
            {languages.map((lang) => {
              const isSelected = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 flex items-center justify-center border ${
                    isSelected
                      ? isHeaderLight
                        ? "bg-white text-amber-600 border-slate-200 shadow-sm font-extrabold"
                        : "bg-white/25 text-white border-white/30 shadow-sm font-extrabold"
                      : isHeaderLight
                      ? "border-transparent text-slate-500 hover:text-slate-950 hover:bg-slate-100"
                      : "border-transparent text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                  title={lang.label}
                >
                  <span>{lang.code}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Call */}
          <a
            href="tel:+34644618632"
            className={`flex items-center gap-2 px-5 py-2.5 font-sans font-bold text-xs uppercase tracking-widest rounded-full shadow-sm transition-all duration-300 ${
              isHeaderLight
                ? "bg-slate-900 hover:bg-amber-600 text-white"
                : "bg-white hover:bg-amber-500 hover:text-white text-slate-950"
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>+34 644 618 632</span>
          </a>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2.5 lg:hidden">
          {/* Direct Flag Language Selector Mobile */}
          <div className={`flex items-center gap-0.5 p-0.5 rounded-lg border ${
            isHeaderLight
              ? "bg-slate-50 border-slate-200/80"
              : "bg-white/10 border-white/20"
          }`}>
            {languages.map((lang) => {
              const isSelected = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 flex items-center justify-center border ${
                    isSelected
                      ? isHeaderLight
                        ? "bg-white text-amber-600 border-slate-200 shadow-xs font-extrabold"
                        : "bg-white/25 text-white border-white/35 shadow-xs font-extrabold"
                      : isHeaderLight
                      ? "border-transparent text-slate-500 hover:text-slate-950"
                      : "border-transparent text-slate-300 hover:text-white"
                  }`}
                  title={lang.label}
                >
                  <span>{lang.code}</span>
                </button>
              );
            })}
          </div>

          {/* Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg border cursor-pointer transition-colors ${
              isHeaderLight
                ? "border-slate-200 text-slate-700 hover:bg-slate-100"
                : "border-white/20 text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-3 bg-white border border-slate-200/60 rounded-xl overflow-hidden shadow-lg"
          >
            <div className="px-5 py-4 flex flex-col gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full py-2.5 px-4 rounded-lg text-left text-xs font-bold uppercase tracking-wider transition-colors ${
                    activeSection === item.id
                      ? "bg-amber-50 text-amber-900 font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-3 mt-1 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href="tel:+34644618632"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Llamar: +34 644 618 632</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
