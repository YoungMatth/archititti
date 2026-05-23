"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-accent-light text-sm font-medium uppercase tracking-[0.3em] mb-6 block">
            Iniziamo insieme
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl mx-auto">
            Hai un progetto in mente?
            <br />
            Parliamone.
          </h2>
          <p className="mt-6 text-lg text-white/60 max-w-xl mx-auto">
            La prima consulenza è gratuita. Raccontaci la tua visione e
            insieme troveremo la forma giusta.
          </p>
          <div className="mt-10">
            <Button
              href="/contatti"
              size="lg"
              className="bg-accent text-white hover:bg-accent-light"
            >
              Richiedi Consulenza Gratuita
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
