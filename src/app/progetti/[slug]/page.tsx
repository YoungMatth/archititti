import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/lib/projects";
import { Button } from "@/components/ui/Button";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Progetto non trovato" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={project.images?.[0] || project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

        {/* Back button */}
        <div className="absolute top-8 left-6 lg:left-8 z-10">
          <Link
            href="/progetti"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            Tutti i progetti
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="mx-auto max-w-7xl">
            <span className="text-accent-light text-sm font-medium uppercase tracking-widest mb-3 block">
              {project.category}
            </span>
            <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              {project.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Description */}
            <div className="lg:col-span-2">
              <p className="text-lg lg:text-xl text-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Details sidebar */}
            <div className="space-y-6 border-t lg:border-t-0 lg:border-l border-border pt-8 lg:pt-0 lg:pl-12">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-muted">
                  Luogo
                </span>
                <p className="mt-1 text-primary font-medium">
                  {project.location}
                </p>
              </div>
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-muted">
                  Anno
                </span>
                <p className="mt-1 text-primary font-medium">{project.year}</p>
              </div>
              {project.area && (
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted">
                    Superficie
                  </span>
                  <p className="mt-1 text-primary font-medium">
                    {project.area}
                  </p>
                </div>
              )}
              {project.client && (
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted">
                    Cliente
                  </span>
                  <p className="mt-1 text-primary font-medium">
                    {project.client}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.images && project.images.length > 1 && (
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={img}
                    alt={`${project.title} — foto ${i + 2}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-display)] text-2xl md:text-3xl font-bold text-primary">
            Ti piace questo progetto?
          </h2>
          <p className="mt-3 text-muted">
            Raccontaci la tua idea. La prima consulenza è gratuita.
          </p>
          <div className="mt-8">
            <Button href="/contatti" size="lg">
              Richiedi Consulenza
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
