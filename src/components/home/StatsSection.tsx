"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "15+", label: "Anni di esperienza" },
  { value: "120+", label: "Progetti completati" },
  { value: "8", label: "Premi di design" },
  { value: "100%", label: "Clienti soddisfatti" },
];

export function StatsSection() {
  return (
    <section className="py-16 lg:py-24 border-b border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <span className="font-[var(--font-display)] text-4xl lg:text-5xl font-bold text-primary">
                {stat.value}
              </span>
              <p className="mt-2 text-sm text-muted uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
