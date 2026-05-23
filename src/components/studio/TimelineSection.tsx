"use client";

import { motion } from "framer-motion";

const milestones = [
  { year: "2009", event: "Fondazione dello studio a Milano" },
  { year: "2012", event: "Primo premio — Concorso Giovani Architetti Lombardia" },
  { year: "2015", event: "Apertura divisione Interior Design" },
  { year: "2018", event: "100° progetto completato" },
  { year: "2020", event: "Pubblicazione su Domus e Abitare" },
  { year: "2022", event: "Espansione team a 12 professionisti" },
  { year: "2024", event: "Premio Architettura Sostenibile — Regione Sicilia" },
];

export function TimelineSection() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-accent-light mb-4 block">
            La nostra storia
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold">
            15 anni di architettura
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/20 -translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`relative flex items-center gap-6 md:gap-12 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse md:text-right"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-accent rounded-full -translate-x-1/2 z-10" />

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                  <span className="font-[var(--font-display)] text-2xl font-bold text-accent-light">
                    {milestone.year}
                  </span>
                  <p className="mt-1 text-white/70">{milestone.event}</p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
