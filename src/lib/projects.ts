/* ═══════════════════════════════════════════════════════════
   ARCHITITTI — Database progetti (placeholder)
   In produzione questo verrebbe da un CMS (Sanity, Contentful, etc.)
   ═══════════════════════════════════════════════════════════ */

export interface Project {
  title: string;
  slug: string;
  category: string;
  year: number;
  location: string;
  description: string;
  image: string;
  images?: string[];
  area?: string;
  client?: string;
}

export const CATEGORIES = [
  "Tutti",
  "Residenziale",
  "Commerciale",
  "Interior Design",
  "Ristrutturazione",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const PROJECTS: Project[] = [
  {
    title: "Villa Serena",
    slug: "villa-serena",
    category: "Residenziale",
    year: 2024,
    location: "Lago di Como",
    description:
      "Una villa contemporanea che dialoga con il paesaggio lacustre. Volumi puri, ampie vetrate e materiali naturali creano un rifugio dove interno ed esterno si fondono.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
    area: "450 mq",
    client: "Privato",
  },
  {
    title: "Loft Navigli",
    slug: "loft-navigli",
    category: "Interior Design",
    year: 2024,
    location: "Milano",
    description:
      "Trasformazione di un ex laboratorio industriale in un loft residenziale. Conservazione degli elementi originali — travi in ferro, pavimento in cemento — integrati con arredi contemporanei.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
    area: "180 mq",
    client: "Privato",
  },
  {
    title: "Boutique Hotel Ortigia",
    slug: "boutique-hotel-ortigia",
    category: "Commerciale",
    year: 2023,
    location: "Siracusa",
    description:
      "Recupero di un palazzo settecentesco nel cuore di Ortigia, trasformato in un boutique hotel di 12 camere. Rispetto della stratificazione storica con inserti di design contemporaneo.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    ],
    area: "850 mq",
    client: "Ortigia Hospitality Srl",
  },
  {
    title: "Casa Monferrato",
    slug: "casa-monferrato",
    category: "Ristrutturazione",
    year: 2023,
    location: "Monferrato, Piemonte",
    description:
      "Ristrutturazione integrale di un casale piemontese del '700. Consolidamento strutturale, efficientamento energetico e ridefinizione degli spazi interni nel rispetto dell'identità rurale.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    ],
    area: "320 mq",
    client: "Privato",
  },
  {
    title: "Flagship Store Tessuti Italiani",
    slug: "flagship-store-tessuti",
    category: "Commerciale",
    year: 2023,
    location: "Roma",
    description:
      "Concept store per un brand di tessuti di lusso. Lo spazio racconta la materia: pareti in argilla cruda, espositori in ottone, illuminazione scenografica che esalta le texture.",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    ],
    area: "200 mq",
    client: "Tessuti Italiani SpA",
  },
  {
    title: "Appartamento Brera",
    slug: "appartamento-brera",
    category: "Interior Design",
    year: 2022,
    location: "Milano",
    description:
      "Ridisegno completo di un appartamento d'epoca nel quartiere di Brera. Pavimenti in terrazzo veneziano restaurati, boiserie reinterpretate in chiave moderna, cucina a vista.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
    ],
    area: "140 mq",
    client: "Privato",
  },
  {
    title: "Villa Etna",
    slug: "villa-etna",
    category: "Residenziale",
    year: 2022,
    location: "Catania",
    description:
      "Residenza unifamiliare ai piedi dell'Etna. Pietra lavica locale, legno di castagno e ampie terrazze che incorniciano il vulcano. Architettura che nasce dal territorio.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    ],
    area: "380 mq",
    client: "Privato",
  },
  {
    title: "Coworking Tortona",
    slug: "coworking-tortona",
    category: "Commerciale",
    year: 2022,
    location: "Milano",
    description:
      "Spazio di coworking in un ex capannone industriale. 1200 mq di flessibilità: postazioni open, uffici privati, sale riunioni e area relax. Acustica curata, luce naturale zenitale.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    ],
    area: "1200 mq",
    client: "WeWork Italia",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: Category): Project[] {
  if (category === "Tutti") return PROJECTS;
  return PROJECTS.filter((p) => p.category === category);
}
