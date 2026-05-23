import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Archititti — Studio di Architettura",
    template: "%s | Archititti",
  },
  description:
    "Progettiamo spazi che raccontano storie. Studio di architettura italiano specializzato in residenziale, commerciale e interior design.",
  keywords: [
    "architettura",
    "studio architettura",
    "interior design",
    "Milano",
    "progettazione",
    "ristrutturazione",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Archititti",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-[var(--font-body)] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
