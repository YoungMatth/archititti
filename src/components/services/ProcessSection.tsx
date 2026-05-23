"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Consulenza iniziale",
    description:
      "Incontro conoscitivo gratuito per comprendere esigenze, budget e tempistiche. Definiamo insieme gli obiettivi del progetto.",
  },
  {
    number: "02",
    title: "Concept & Progetto preliminare",
    description:
      "Sviluppiamo le prime idee progettuali con schizzi, moodboard e planimetrie. Presentiamo 2-3 opzioni tra cui scegliere.",
  },
  {
    number: "03",
    title: "Progetto definitivo",
    description:
      "Dettagliamo la soluzione scelta: piante, sezioni, prospetti, render 3D, scelta materiali e preventivo di massima.",
  },
  {
    number: "04",
    title: "Progetto esecutivo",
    description:
      "Elaboriamo tutti i documenti tecnici necessari per il cantiere: dettagli costruttivi, capitolato, computo metrico.",
  },
  {
    number: "05",
    title: "Direzione lavori",
    description:
      "Seguiamo il cantiere dall'inizio alla fine. Coordiniamo le imprese, controlliamo la qualità e gestiamo varianti e imprevisti.",
  },
  {
    number: "06",
    title: "Consegna",
    description:
      "Verifica finale, collaudo e consegna dello spazio completato. Il progetto diventa realtà.",
  },
];

export function ProcessSection() {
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
            Il processo
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold">
            Come lavoriamo
          </h2>
          <p className="mt-4 text-white/60 max-w-2xl">
            Un percorso chiaro e strutturato, dalla prima idea alla consegna
            delle chiavi.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border-t border-white/20 pt-6"
            >
              <span className="font-[var(--font-display)] text-3xl font-bold text-accent-light">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
