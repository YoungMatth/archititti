"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  // Only the homepage has a dark hero — all other pages have white background
  const isHeroPage = pathname === "/";

  // Determine if navbar text should be light (white) or dark
  const isLight = isHeroPage && !isScrolled && !isMobileOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll(); // Run on mount
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || !isHeroPage
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-[60]" onClick={closeMobile}>
            <span
              className={cn(
                "font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300",
                isMobileOpen
                  ? "text-primary"
                  : isLight
                  ? "text-white"
                  : "text-primary"
              )}
            >
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium tracking-wide uppercase transition-colors duration-200",
                  isLight
                    ? "text-white/80 hover:text-white"
                    : "text-primary/70 hover:text-primary",
                  pathname === link.href &&
                    (isLight ? "text-white" : "text-accent")
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent"
                  />
                )}
              </Link>
            ))}

            {/* CTA */}
            <Link
              href="/contatti"
              className={cn(
                "ml-2 px-5 py-2.5 text-sm font-medium tracking-wide uppercase border transition-all duration-200 cursor-pointer",
                isLight
                  ? "border-white text-white hover:bg-white hover:text-primary"
                  : "border-primary text-primary hover:bg-primary hover:text-white"
              )}
            >
              Consulenza
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={cn(
              "lg:hidden relative z-[60] p-2 -mr-2 cursor-pointer transition-colors duration-200",
              isMobileOpen
                ? "text-primary"
                : isLight
                ? "text-white"
                : "text-primary"
            )}
            aria-label={isMobileOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[55] bg-white lg:hidden flex flex-col"
          >
            {/* Spacer for navbar height */}
            <div className="h-16 sm:h-20 shrink-0" />

            {/* Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMobile}
                    className={cn(
                      "block text-2xl sm:text-3xl font-[var(--font-display)] font-medium tracking-wide text-primary/70 hover:text-primary active:text-accent transition-colors py-2",
                      pathname === link.href && "text-accent"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                className="mt-6"
              >
                <Link
                  href="/contatti"
                  onClick={closeMobile}
                  className="inline-block px-8 py-3.5 bg-primary text-white text-sm font-medium tracking-wide uppercase cursor-pointer active:bg-primary-light transition-colors"
                >
                  Richiedi Consulenza
                </Link>
              </motion.div>
            </div>

            {/* Bottom info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="px-6 py-6 border-t border-border text-center"
            >
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                @archititti.studio
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
