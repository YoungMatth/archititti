"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In produzione: invio a API/email service
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-16 text-center"
      >
        <h3 className="font-[var(--font-display)] text-2xl font-bold text-primary">
          Messaggio inviato
        </h3>
        <p className="mt-3 text-muted">
          Grazie per averci contattato. Ti risponderemo entro 24 ore lavorative.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      {/* Name row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-primary mb-2"
          >
            Nome *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            className="w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-primary placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
            placeholder="Il tuo nome"
          />
        </div>
        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-primary mb-2"
          >
            Cognome *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            className="w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-primary placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
            placeholder="Il tuo cognome"
          />
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-primary mb-2"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-primary placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
            placeholder="email@esempio.it"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-primary mb-2"
          >
            Telefono
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-primary placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
            placeholder="+39 ..."
          />
        </div>
      </div>

      {/* Project type */}
      <div>
        <label
          htmlFor="projectType"
          className="block text-sm font-medium text-primary mb-2"
        >
          Tipo di progetto
        </label>
        <select
          id="projectType"
          name="projectType"
          className="w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-primary focus:border-accent focus:outline-none transition-colors cursor-pointer"
        >
          <option value="">Seleziona...</option>
          <option value="residenziale">Progettazione Residenziale</option>
          <option value="commerciale">Progettazione Commerciale</option>
          <option value="interior">Interior Design</option>
          <option value="ristrutturazione">Ristrutturazione</option>
          <option value="direzione-lavori">Direzione Lavori</option>
          <option value="altro">Altro</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-primary mb-2"
        >
          Raccontaci il tuo progetto *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-primary placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors resize-none"
          placeholder="Descrivi brevemente la tua idea, il luogo, le tempistiche..."
        />
      </div>

      {/* Privacy */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="privacy"
          name="privacy"
          required
          className="mt-1 w-4 h-4 accent-accent cursor-pointer"
        />
        <label htmlFor="privacy" className="text-sm text-muted cursor-pointer">
          Acconsento al trattamento dei dati personali ai sensi del GDPR.
          Leggi la{" "}
          <span className="text-accent underline">privacy policy</span>.
        </label>
      </div>

      {/* Submit */}
      <Button type="submit" size="lg" className="w-full md:w-auto">
        Invia Richiesta
      </Button>
    </motion.form>
  );
}
