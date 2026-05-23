"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-10"
    >
      <div>
        <h3 className="font-[var(--font-display)] text-xl font-semibold text-primary mb-6">
          Informazioni
        </h3>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <MapPin size={20} className="text-accent mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-primary">Indirizzo</p>
              <p className="text-sm text-muted mt-1">{SITE_CONFIG.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone size={20} className="text-accent mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-primary">Telefono</p>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="text-sm text-muted mt-1 hover:text-accent transition-colors"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail size={20} className="text-accent mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-primary">Email</p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-sm text-muted mt-1 hover:text-accent transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock size={20} className="text-accent mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-primary">Orari</p>
              <p className="text-sm text-muted mt-1">
                Lun — Ven: 9:00 — 18:00
                <br />
                Sab: su appuntamento
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social */}
      <div className="pt-8 border-t border-border">
        <h3 className="font-[var(--font-display)] text-xl font-semibold text-primary mb-4">
          Seguici
        </h3>
        <a
          href={SITE_CONFIG.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 text-muted hover:text-accent transition-colors cursor-pointer"
        >
          <InstagramIcon size={20} />
          <span className="text-sm font-medium">@archititti.studio</span>
        </a>
      </div>
    </motion.div>
  );
}
