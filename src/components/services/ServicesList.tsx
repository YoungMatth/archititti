"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const SERVICE_IMAGES: Record<string, string> = {
  residenziale:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  commerciale:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  "interior-design":
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  ristrutturazioni:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  "direzione-lavori":
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
};

export function ServicesList() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="space-y-0 divide-y divide-border">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.slug}
              id={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-10 lg:py-16 first:pt-0"
            >
              {/* Number */}
              <div className="lg:col-span-1">
                <span className="text-sm font-medium text-accent">
                  0{i + 1}
                </span>
              </div>

              {/* Title & Description */}
              <div className="lg:col-span-5">
                <h2 className="font-[var(--font-display)] text-2xl lg:text-3xl font-bold text-primary">
                  {service.title}
                </h2>
                <p className="mt-4 text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Image */}
              <div className="lg:col-span-6 lg:pl-8">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={SERVICE_IMAGES[service.slug]}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
