import React, { useState } from "react";
import { Language } from "../types";
import { translations } from "../translations";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, Check, Copy, ExternalLink, Shield, Facebook, Linkedin, Instagram } from "lucide-react";
import aliciaContact from "../../Alicia 4.jpeg";

interface ContactProps {
  currentLang: Language;
  prefilledInsurance: string;
  onOpenPrivacy: () => void;
}

export default function Contact({ currentLang, prefilledInsurance, onOpenPrivacy }: ContactProps) {
  const t = translations[currentLang].contacto;

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    activity: "",
    phone: "",
    email: "",
    insuranceType: prefilledInsurance || "",
    message: "",
    preference: "email",
    privacyAccepted: false,
  });

  // Prefill hook if prop changes
  useState(() => {
    if (prefilledInsurance) {
      setFormData((prev) => ({ ...prev, insuranceType: prefilledInsurance }));
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyAccepted) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          type: `Consulta sobre ${formData.insuranceType || "Seguros generales"}`,
          message: formData.message,
          activity: formData.activity,
          preferredContact: formData.preference,
        }),
      });

      const resData = await response.json();
      if (response.ok && resData.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          activity: "",
          phone: "",
          email: "",
          insuranceType: "",
          message: "",
          preference: "email",
          privacyAccepted: false,
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (err) {
      console.error("Error submitting contact request:", err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(t.officeDetails.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contacto-section" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-800 font-semibold tracking-wider uppercase text-xs block mb-3"
          >
            {translations[currentLang].nav.contacto}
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

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Left Column: Cards detailing and map */}
          <div className="lg:col-span-5 space-y-8">
            {/* Alicia Ivars Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm flex items-center gap-5"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={aliciaContact}
                  alt="Alicia Ivars"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-cover border-2 border-amber-500 shadow-xs"
                />
                <div className="absolute bottom-0 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
              </div>
              <div className="font-sans">
                <h3 className="font-serif text-xl font-bold text-slate-900 leading-tight">
                  Alicia Ivars
                </h3>
                <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mt-1">
                  {currentLang === "es" ? "Correduría de Seguros Independiente" : currentLang === "en" ? "Independent Insurance Broker" : "Unabhängige Versicherungsmaklerin"}
                </p>
                <div className="flex items-center gap-1.5 mt-2.5 text-[11px] font-semibold text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>{currentLang === "es" ? "Disponible ahora" : currentLang === "en" ? "Available now" : "Jetzt erreichbar"}</span>
                </div>
              </div>
            </motion.div>

            <div className="bg-white rounded-3xl p-8 border border-slate-150 shadow-sm space-y-6">
              <h2 className="font-serif text-xl font-bold text-slate-950 pb-4 border-b border-slate-100">
                {currentLang === "es" ? "Datos de la Oficina" : currentLang === "en" ? "Office Information" : "Büroangaben"}
              </h2>

              {/* Address card */}
              <div className="flex items-start gap-4 text-sm text-slate-700 font-sans">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-800 flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                    {currentLang === "es" ? "Dirección física" : currentLang === "en" ? "Physical Address" : "Physische Adresse"}
                  </h4>
                  <p className="text-slate-600 leading-relaxed mb-2">
                    {t.officeDetails.address}
                  </p>
                  <button
                    onClick={handleCopyAddress}
                    className="text-xs font-bold text-amber-800 hover:text-amber-900 flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">{currentLang === "es" ? "Copiado" : currentLang === "en" ? "Copied" : "Kopiert"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{currentLang === "es" ? "Copiar dirección" : currentLang === "en" ? "Copy address" : "Adresse kopieren"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex items-start gap-4 text-sm text-slate-700 font-sans">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-800 flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                    {currentLang === "es" ? "Teléfono móvil" : currentLang === "en" ? "Mobile Phone" : "Handynummer"}
                  </h4>
                  <a
                    href="tel:+34644618632"
                    className="text-slate-600 hover:text-amber-800 font-semibold"
                  >
                    {t.officeDetails.phone}
                  </a>
                </div>
              </div>

              {/* Email card */}
              <div className="flex items-start gap-4 text-sm text-slate-700 font-sans">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-800 flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                    {currentLang === "es" ? "Correo electrónico" : currentLang === "en" ? "Email Address" : "E-Mail-Adresse"}
                  </h4>
                  <a
                    href="mailto:info@alivars.com"
                    className="text-slate-600 hover:text-amber-800 font-semibold"
                  >
                    {t.officeDetails.email}
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4 text-sm text-slate-700 font-sans pb-4 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/10 flex items-center justify-center text-amber-800 flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                    {currentLang === "es" ? "Horario de atención" : currentLang === "en" ? "Opening Hours" : "Öffnungszeiten"}
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {t.officeDetails.schedule}
                  </p>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="flex items-center gap-4 pt-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-sans">
                  {currentLang === "es" ? "Síguenos:" : currentLang === "en" ? "Follow Us:" : "Folgen Sie uns:"}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.facebook.com/albroksaelspoblets"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-amber-500/5 hover:bg-amber-600 border border-amber-500/10 text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300"
                    title="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://es.linkedin.com/in/alicia-ivars-058bb8177"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-amber-500/5 hover:bg-amber-600 border border-amber-500/10 text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/alicia_ivars/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-amber-500/5 hover:bg-amber-600 border border-amber-500/10 text-slate-700 hover:text-white flex items-center justify-center transition-all duration-300"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form working with Resend */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
              <h2 className="font-serif text-2xl font-bold text-slate-950 mb-2">
                {t.formTitle}
              </h2>
              <p className="text-slate-500 font-sans text-xs mb-6">
                {currentLang === "es" ? "Alicia responderá a tu solicitud con la máxima transparencia." : currentLang === "en" ? "Alicia will reply to your request with total transparency." : "Alicia wird Ihre Anfrage mit absoluter Transparenz beantworten."}
              </p>

              {submitStatus === "success" ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-emerald-950">
                    {currentLang === "es" ? "¡Mensaje Enviado!" : currentLang === "en" ? "Message Sent!" : "Nachricht gesendet!"}
                  </h3>
                  <p className="text-emerald-700 text-sm font-sans leading-relaxed">
                    {t.successMsg}
                  </p>
                  <button
                    onClick={() => setSubmitStatus("idle")}
                    className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl cursor-pointer transition-colors"
                  >
                    {currentLang === "es" ? "Enviar otro mensaje" : currentLang === "en" ? "Send another message" : "Andere Nachricht senden"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.name} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={isSubmitting}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                    />
                  </div>

                  {/* Two columns: Phone and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {t.fields.phone} *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        disabled={isSubmitting}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {t.fields.email} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>
                  </div>

                  {/* Two columns: Insurance type and Company Activity (optional) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-insurance-type" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {t.fields.insuranceType}
                      </label>
                      <input
                        id="contact-insurance-type"
                        type="text"
                        disabled={isSubmitting}
                        value={formData.insuranceType}
                        onChange={(e) => setFormData({ ...formData, insuranceType: e.target.value })}
                        placeholder={currentLang === "es" ? "Ej. Coche, Hogar, Comercio..." : currentLang === "en" ? "e.g. Car, Home, Business..." : "z. B. Auto, Haus, Gewerbe..."}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-activity" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {t.fields.activity}
                      </label>
                      <input
                        id="contact-activity"
                        type="text"
                        disabled={isSubmitting}
                        value={formData.activity}
                        onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                        placeholder={currentLang === "es" ? "Ej. Restaurante, Fontanero..." : currentLang === "en" ? "e.g. Restaurant, Plumber..." : "z. B. Restaurant, Klempner..."}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>
                  </div>

                  {/* Message box */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.message}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all resize-none"
                    />
                  </div>

                  {/* Preferred contact method */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.preference}
                    </label>
                    <div className="flex flex-wrap gap-4">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="preference"
                          value="email"
                          checked={formData.preference === "email"}
                          onChange={() => setFormData({ ...formData, preference: "email" })}
                          className="text-amber-600 focus:ring-2 focus:ring-amber-500"
                        />
                        <span>{t.fields.prefEmail}</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="preference"
                          value="phone"
                          checked={formData.preference === "phone"}
                          onChange={() => setFormData({ ...formData, preference: "phone" })}
                          className="text-amber-600 focus:ring-2 focus:ring-amber-500"
                        />
                        <span>{t.fields.prefPhone}</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="preference"
                          value="whatsapp"
                          checked={formData.preference === "whatsapp"}
                          onChange={() => setFormData({ ...formData, preference: "whatsapp" })}
                          className="text-amber-600 focus:ring-2 focus:ring-amber-500"
                        />
                        <span>{t.fields.prefWhatsapp}</span>
                      </label>
                    </div>
                  </div>

                  {/* Privacy checkbox & modal trigger */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.privacyAccepted}
                        onChange={(e) => setFormData({ ...formData, privacyAccepted: e.target.checked })}
                        className="mt-1 text-amber-600 focus:ring-2 focus:ring-amber-500 rounded"
                      />
                      <span className="text-xs text-slate-500 leading-normal font-sans">
                        {t.fields.privacyCheckbox}{" "}
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="text-amber-800 hover:text-amber-900 font-bold underline focus:outline-none"
                        >
                          {translations[currentLang].privacy.title}
                        </button>
                      </span>
                    </label>
                  </div>

                  {submitStatus === "error" && (
                    <p className="text-red-600 text-xs font-semibold">
                      {currentLang === "es"
                        ? "Ocurrió un error al enviar tu consulta. Por favor, inténtalo de nuevo."
                        : currentLang === "en"
                        ? "An error occurred while submitting your inquiry. Please try again."
                        : "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut."}
                    </p>
                  )}

                  {/* Send Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.privacyAccepted}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-slate-900 hover:bg-amber-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <span>{isSubmitting ? t.sending : t.sendBtn}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Custom, Interactive Map Representation showing Calle Mayor 34 Bajo, Els Poblets */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-150 shadow-sm">
          <div className="p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-slate-950 mb-1">
                {currentLang === "es" ? "Nuestra Ubicación en Els Poblets" : currentLang === "en" ? "Our Location in Els Poblets" : "Unser Standort in Els Poblets"}
              </h3>
              <p className="text-slate-500 font-sans text-xs">
                Calle Mayor, 34 Bajo, 03779 Els Poblets, Alicante (La Marina Alta)
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://maps.google.com/?q=Calle+Mayor+34,+Els+Poblets,+Alicante"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 font-bold text-xs rounded-xl cursor-pointer transition-colors"
              >
                <span>{currentLang === "es" ? "Ver en Google Maps" : currentLang === "en" ? "Open in Google Maps" : "In Google Maps öffnen"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Google Maps */}
          <div className="relative h-96 bg-slate-100 overflow-hidden">
            <iframe
              title="Els Poblets Office Map"
              width="100%"
              height="100%"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              scrolling="no"
              src="https://maps.google.com/maps?q=38.84882,0.01602&hl=es&z=16&output=embed"
              className="border-0 w-full h-full"
              allowFullScreen
              loading="lazy"
            />
            
            {/* Elegant Floating Info Badge */}
            <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 shadow-lg z-10">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Shield className="w-4 h-4 fill-white text-amber-600" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-950 mb-1">
                    Alicia Ivars Seguros
                  </h4>
                  <p className="text-slate-600 font-sans text-xs leading-normal">
                    Calle Mayor, 34 Bajo, 03779 Els Poblets, Alicante (La Marina Alta)
                  </p>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
