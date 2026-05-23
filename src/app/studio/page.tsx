import type { Metadata } from "next";
import { StudioHero } from "@/components/studio/StudioHero";
import { TeamSection } from "@/components/studio/TeamSection";
import { ValuesSection } from "@/components/studio/ValuesSection";
import { TimelineSection } from "@/components/studio/TimelineSection";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Scopri il team e la filosofia dello studio di architettura Archititti. 15 anni di esperienza nella progettazione di spazi che raccontano storie.",
};

export default function StudioPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <StudioHero />
      <ValuesSection />
      <TeamSection />
      <TimelineSection />
    </div>
  );
}
