import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { MapSection } from "@/components/contact/MapSection";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Richiedi una consulenza gratuita. Contatta lo studio di architettura Archititti a Milano.",
};

export default function ContattiPage() {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Header */}
      <section className="py-16 lg:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <span className="text-sm font-medium uppercase tracking-widest text-accent mb-4 block">
            Contatti
          </span>
          <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-primary max-w-3xl">
            Parliamo del tuo progetto
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            La prima consulenza è gratuita e senza impegno. Raccontaci la tua
            idea e insieme troveremo la forma giusta.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <MapSection />
    </div>
  );
}
