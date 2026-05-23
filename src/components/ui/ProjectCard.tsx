"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  slug: string;
  index?: number;
}

export function ProjectCard({
  title,
  category,
  image,
  slug,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/progetti/${slug}`}
        className="group block relative overflow-hidden cursor-pointer"
      >
        {/* Image */}
        <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-neutral-dark">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />

          {/* Arrow icon */}
          <div className="absolute top-4 right-4 p-2 bg-white/0 group-hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100">
            <ArrowUpRight size={20} className="text-primary" />
          </div>
        </div>

        {/* Info */}
        <div className="mt-4">
          <span className="text-xs font-medium uppercase tracking-wider text-accent">
            {category}
          </span>
          <h3 className="mt-1 text-lg font-[var(--font-display)] font-semibold text-primary group-hover:text-accent transition-colors">
            {title}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}
