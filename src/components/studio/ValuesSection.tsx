"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Ascolto",
    description:
      "Ogni progetto inizia con una conversazione. Comprendiamo bisogni, desideri e vincoli prima di tracciare la prima linea.",
  },
  {
    title: "Contesto",
    description:
      "L'architettura non esiste nel vuoto. Studiamo il luogo, la luce, la storia e il paesaggio per progettare in armonia.",
  },
  {
    title: "Materia",
    description:
      "Scegliamo materiali che invecchiano con grazia. Pietra, legno, ferro, vetro: ogni superficie racconta il tempo.",
  },
  {
    title: "Dettaglio",
    description:
      "La qualità si misura nei particolari. Giunti, soglie, maniglie: curiamo ogni elemento fino alla scala 1:1.",
  },
];

export function ValuesSection() {
  return (
    <section className="py-24 lg:py-32 bg-neutral">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
            I nostri valori
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-primary">
            Come lavoriamo
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border-l-2 border-accent pl-6"
            >
              <h3 className="font-[var(--font-display)] text-xl font-semibold text-primary">
                {value.title}
              </h3>
              <p className="mt-3 text-muted leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
