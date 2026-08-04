import React, { useState } from "react";
import { Language } from "../types";
import { translations } from "../translations";
import { motion } from "motion/react";
import { Check, Calendar, Users, Briefcase, Car, PlaneTakeoff, ShieldCheck, Mail, Phone, User, Send } from "lucide-react";

interface CarRentalProps {
  currentLang: Language;
}

export default function CarRental({ currentLang }: CarRentalProps) {
  const t = translations[currentLang].alquiler;

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleType: "",
    pickupDate: "",
    returnDate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
          type: `Solicitud Alquiler de Coche (${formData.vehicleType})`,
          message: `Fechas: Recogida ${formData.pickupDate} - Entrega ${formData.returnDate}`,
          ...formData,
        }),
      });

      const resData = await response.json();
      if (response.ok && resData.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          vehicleType: "",
          pickupDate: "",
          returnDate: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (err) {
      console.error("Error submitting rent request:", err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="alquiler-section" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-800 font-semibold tracking-wider uppercase text-xs block mb-3"
          >
            {translations[currentLang].nav.alquiler}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6"
          >
            {currentLang === "es"
              ? "Alquiler de Coches con Servicio Aeropuerto"
              : currentLang === "en"
              ? "Car Rental with Airport Drop-off Service"
              : "Autovermietung mit Flughafen-Service"}
          </motion.h1>
          <p className="text-amber-700 font-semibold tracking-wide text-lg font-sans mb-4">
            {currentLang === "es" ? "Nos adaptamos a tus circunstancias" : currentLang === "en" ? "We adapt to your circumstances" : "Wir passen uns Ihren Umständen an"}
          </p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base leading-relaxed font-sans"
          >
            {t.desc}
          </motion.p>
        </div>

        {/* Content Layout: Left list & cars grid, Right sticky rent form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Benefits checklist & Car categories */}
          <div className="lg:col-span-7 space-y-12">
            {/* Checklist Box */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                <span>{currentLang === "es" ? "Condiciones Transparentes" : currentLang === "en" ? "Transparent Conditions" : "Transparente Konditionen"}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-slate-700 text-sm font-sans font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicle Grid */}
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-slate-800">
                {currentLang === "es" ? "Nuestra Flota Disponible" : currentLang === "en" ? "Our Available Fleet" : "Unsere verfügbare Flotte"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.vehicles.map((car) => (
                  <div
                    key={car.id}
                    className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-40 bg-slate-100 overflow-hidden relative">
                        <img
                          src={car.image}
                          alt={car.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-white">
                          {currentLang === "es" ? "Todo Incluido" : currentLang === "en" ? "All-Inclusive" : "Alles Inklusive"}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif text-base font-bold text-slate-900 mb-2">
                          {car.name}
                        </h3>
                        <p className="text-slate-500 text-xs font-sans leading-relaxed mb-4">
                          {car.desc}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-600 font-sans">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <Users className="w-4 h-4 text-slate-400" />
                        <span>{car.seats} {currentLang === "es" ? "Plazas" : currentLang === "en" ? "Seats" : "Sitze"}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-semibold">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span>{car.bags} {currentLang === "es" ? "Maletas" : currentLang === "en" ? "Bags" : "Taschen"}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Rent Booking Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-md">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-slate-950 mb-2">
                  {t.formTitle}
                </h3>
                <p className="text-slate-500 font-sans text-xs">
                  {currentLang === "es" ? "Alicia procesará tu presupuesto sin comisiones añadidas." : currentLang === "en" ? "Alicia will process your quote with zero added commissions." : "Alicia wird Ihr Angebot ohne zusätzliche Gebühren bearbeiten."}
                </p>
              </div>

              {submitStatus === "success" ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-emerald-900">
                    {currentLang === "es" ? "¡Petición Enviada!" : currentLang === "en" ? "Request Submitted!" : "Anfrage gesendet!"}
                  </h4>
                  <p className="text-emerald-700 text-sm font-sans leading-relaxed">
                    {translations[currentLang].contacto.successMsg}
                  </p>
                  <button
                    onClick={() => setSubmitStatus("idle")}
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                  >
                    {currentLang === "es" ? "Solicitar otro coche" : currentLang === "en" ? "Request another car" : "Anderes Auto anfordern"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="rental-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.name}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="rental-name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="rental-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.email}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="rental-email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label htmlFor="rental-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.phone}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="rental-phone"
                        type="tel"
                        required
                        disabled={isSubmitting}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all"
                      />
                    </div>
                  </div>

                  {/* Vehicle selection */}
                  <div className="space-y-1.5">
                    <label htmlFor="rental-vehicle-type" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {t.fields.vehicleType}
                    </label>
                    <div className="relative">
                      <Car className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select
                        id="rental-vehicle-type"
                        required
                        disabled={isSubmitting}
                        value={formData.vehicleType}
                        onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-900 transition-all appearance-none"
                      >
                        <option value="">{t.fields.placeholderVehicle}</option>
                        {t.vehicles.map((car) => (
                          <option key={car.id} value={car.name}>
                            {car.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dates: Pick up & return */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="rental-pickup-date" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {t.fields.pickupDate}
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <input
                          id="rental-pickup-date"
                          type="date"
                          required
                          disabled={isSubmitting}
                          value={formData.pickupDate}
                          onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                          className="w-full pl-9 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-950 transition-all text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="rental-return-date" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {t.fields.returnDate}
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <input
                          id="rental-return-date"
                          type="date"
                          required
                          disabled={isSubmitting}
                          value={formData.returnDate}
                          onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                          className="w-full pl-9 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 focus:bg-white text-slate-950 transition-all text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {submitStatus === "error" && (
                    <p className="text-red-600 text-xs font-semibold leading-relaxed">
                      {currentLang === "es"
                        ? "Ocurrió un error al enviar el formulario. Por favor, inténtelo de nuevo o llame por teléfono."
                        : currentLang === "en"
                        ? "An error occurred while submitting the form. Please try again or call us."
                        : "Beim Absenden des Formulars ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut."}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 mt-4"
                  >
                    <span>{isSubmitting ? t.formBtn : t.formBtn}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
