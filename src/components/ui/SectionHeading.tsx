"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "text-center"
      )}
    >
      {label && (
        <span
          className={cn(
            "text-sm font-medium uppercase tracking-widest mb-4 block",
            light ? "text-accent-light" : "text-accent"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-[var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold leading-tight",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg max-w-2xl leading-relaxed",
            light ? "text-white/70" : "text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
