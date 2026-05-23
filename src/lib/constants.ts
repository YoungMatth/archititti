/* ═══════════════════════════════════════════════════════════
   ARCHITITTI — Costanti di progetto
   ═══════════════════════════════════════════════════════════ */

export const SITE_CONFIG = {
  name: "Archititti",
  tagline: "Studio di Architettura",
  description:
    "Progettiamo spazi che raccontano storie. Studio di architettura italiano specializzato in residenziale, commerciale e interior design.",
  url: "https://archititti.it",
  instagram: "https://www.instagram.com/archititti.studio/?hl=it",
  email: "info@archititti.it",
  phone: "+39 02 1234 5678",
  address: "Via Roma 42, 20121 Milano, Italia",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Progetti", href: "/progetti" },
  { label: "Studio", href: "/studio" },
  { label: "Servizi", href: "/servizi" },
  { label: "Contatti", href: "/contatti" },
] as const;

export const SERVICES = [
  {
    title: "Progettazione Residenziale",
    description:
      "Dalla villa unifamiliare all'appartamento urbano, progettiamo abitazioni che riflettono la personalità di chi le vive.",
    slug: "residenziale",
  },
  {
    title: "Progettazione Commerciale",
    description:
      "Spazi retail, uffici e hospitality pensati per massimizzare l'esperienza del cliente e l'efficienza operativa.",
    slug: "commerciale",
  },
  {
    title: "Interior Design",
    description:
      "Interni che bilanciano estetica e funzionalità, con attenzione ai materiali, alla luce e al dettaglio.",
    slug: "interior-design",
  },
  {
    title: "Ristrutturazioni",
    description:
      "Trasformiamo edifici esistenti rispettandone l'identità storica e integrandoli con soluzioni contemporanee.",
    slug: "ristrutturazioni",
  },
  {
    title: "Direzione Lavori",
    description:
      "Supervisione completa del cantiere per garantire qualità, tempi e budget rispettati.",
    slug: "direzione-lavori",
  },
] as const;
