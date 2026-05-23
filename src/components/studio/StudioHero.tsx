"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function StudioHero() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
              Chi siamo
            </span>
            <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
              Uno studio,
              <br />
              molte visioni
            </h1>
            <div className="mt-8 space-y-5 text-muted leading-relaxed text-lg">
              <p>
                Archititti nasce nel 2009 dalla convinzione che l&apos;architettura
                debba essere un atto di ascolto prima che di disegno.
              </p>
              <p>
                Siamo un team multidisciplinare di architetti, designer e
                ingegneri che condividono la stessa ossessione: creare spazi
                che migliorano la vita di chi li abita.
              </p>
              <p>
                Ogni progetto è un dialogo tra committente, contesto e materia.
                Non abbiamo uno stile: abbiamo un metodo.
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative aspect-[3/4] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
              alt="Lo studio Archititti — spazio di lavoro"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
