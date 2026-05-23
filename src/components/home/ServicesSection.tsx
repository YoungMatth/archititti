"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Servizi"
          title="Cosa facciamo"
          description="Un approccio integrato che copre ogni fase del progetto, dall'idea alla realizzazione."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/servizi#${service.slug}`}
                className="group block bg-white p-8 lg:p-10 h-full hover:bg-neutral transition-colors cursor-pointer"
              >
                {/* Number */}
                <span className="text-xs font-medium text-accent tracking-wider">
                  0{i + 1}
                </span>

                <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-primary group-hover:text-accent transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary/50 group-hover:text-accent transition-colors">
                  <span>Scopri</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
