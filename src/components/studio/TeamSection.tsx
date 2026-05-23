"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Marco Architetti",
    role: "Fondatore & Direttore Creativo",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bio: "Laureato al Politecnico di Milano, 20 anni di esperienza in progettazione residenziale e commerciale.",
  },
  {
    name: "Elena Rossi",
    role: "Senior Architect",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    bio: "Specializzata in ristrutturazioni e recupero del patrimonio storico. Ex collaboratrice di David Chipperfield.",
  },
  {
    name: "Luca Bianchi",
    role: "Interior Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Background in product design, porta un approccio materico e sensoriale alla progettazione degli interni.",
  },
  {
    name: "Giulia Conti",
    role: "Project Manager",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    bio: "Ingegnere edile, coordina cantieri complessi garantendo qualità, tempi e budget.",
  },
];

export function TeamSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
            Il team
          </span>
          <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-primary">
            Le persone dietro i progetti
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] overflow-hidden mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Info */}
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-primary">
                {member.name}
              </h3>
              <p className="text-sm text-accent font-medium mt-1">
                {member.role}
              </p>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
