"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function PhilosophySection() {
  return (
    <section className="py-24 lg:py-32 bg-neutral">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80"
              alt="Dettaglio architettonico — filosofia dello studio Archititti"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
              La nostra filosofia
            </span>
            <h2 className="font-[var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              Ogni spazio ha
              <br />
              una storia da raccontare
            </h2>
            <div className="mt-8 space-y-6 text-muted leading-relaxed">
              <p>
                Non progettiamo edifici. Progettiamo esperienze. Ogni linea,
                ogni materiale, ogni gioco di luce è una scelta consapevole
                che risponde a un bisogno reale.
              </p>
              <p>
                Il nostro approccio parte dall&apos;ascolto: comprendiamo chi
                abiterà lo spazio, come lo vivrà, cosa lo farà sentire a casa.
                Solo dopo iniziamo a disegnare.
              </p>
              <p>
                Il risultato è un&apos;architettura che non invecchia, perché
                nasce dalle persone, non dalle mode.
              </p>
            </div>

            {/* Signature detail */}
            <div className="mt-12 pt-8 border-t border-border">
              <p className="font-[var(--font-display)] text-lg text-primary italic">
                &ldquo;L&apos;architettura è il gioco sapiente dei volumi
                sotto la luce.&rdquo;
              </p>
              <p className="mt-2 text-sm text-muted">
                — Le Corbusier
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
