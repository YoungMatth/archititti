import type { Metadata } from "next";
import { ServicesList } from "@/components/services/ServicesList";
import { ProcessSection } from "@/components/services/ProcessSection";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Servizi",
  description:
    "Progettazione residenziale, commerciale, interior design, ristrutturazioni e direzione lavori. Scopri i servizi dello studio Archititti.",
};

export default function ServiziPage() {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Header */}
      <section className="py-16 lg:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
            Servizi
          </span>
          <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-primary max-w-3xl">
            Dall&apos;idea alla realizzazione
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            Un approccio integrato che copre ogni fase del progetto. Dalla prima
            consulenza alla consegna delle chiavi, siamo al vostro fianco.
          </p>
        </div>
      </section>

      {/* Services List */}
      <ServicesList />

      {/* Process */}
      <ProcessSection />

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-primary">
            Hai un progetto in mente?
          </h2>
          <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
            Raccontaci la tua idea. La prima consulenza è gratuita e senza impegno.
          </p>
          <div className="mt-8">
            <Button href="/contatti" size="lg">
              Richiedi Consulenza Gratuita
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
