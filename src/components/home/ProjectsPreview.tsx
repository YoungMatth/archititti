"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";

const FEATURED_PROJECTS = [
  {
    title: "Villa Serena",
    category: "Residenziale",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    slug: "villa-serena",
  },
  {
    title: "Loft Navigli",
    category: "Interior Design",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    slug: "loft-navigli",
  },
  {
    title: "Boutique Hotel Ortigia",
    category: "Commerciale",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    slug: "boutique-hotel-ortigia",
  },
];

export function ProjectsPreview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            label="Portfolio"
            title="Progetti selezionati"
            description="Una selezione dei nostri lavori più recenti, dove visione e materia si incontrano."
          />
          <Button href="/progetti" variant="outline" className="shrink-0">
            Tutti i Progetti
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((project, i) => (
            <ProjectCard key={project.slug} {...project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
