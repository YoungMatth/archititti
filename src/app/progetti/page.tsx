import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Progetti",
  description:
    "Portfolio dei progetti di architettura residenziale, commerciale e interior design dello studio Archititti.",
};

export default function ProgettiPage() {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Header */}
      <section className="py-16 lg:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
            Portfolio
          </span>
          <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-primary max-w-3xl">
            I nostri progetti
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            Una raccolta dei lavori che meglio rappresentano il nostro approccio:
            ascolto, visione, materia. Ogni progetto è una storia unica.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ProjectGrid />
        </div>
      </section>
    </div>
  );
}
