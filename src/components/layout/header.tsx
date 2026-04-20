"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navigation, siteConfig } from "@/content/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  /* escape-routes: Esc key closes mobile nav */
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
  }, [mobileOpen]);

  useEffect(() => {
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [handleEscape]);

  /* nav-state-active: detect active link */
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo — LSM brand mark */}
          <Link href="/" className="flex items-center" aria-label="LSM Home">
            <Image
              src="/Primary.svg"
              alt="LSM"
              width={80}
              height={48}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors duration-200",
                  isActive(item.href)
                    ? "text-navy font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label={`Call us at ${siteConfig.phone}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <Link
              href="/book-a-call"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-accent transition-colors duration-200"
            >
              Let&apos;s Talk ↗
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground min-h-[44px] min-w-[44px]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden overflow-hidden glass border-t border-border"
          >
            <nav className="px-4 py-6 space-y-4" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "block text-lg font-medium transition-colors min-h-[44px] flex items-center",
                    isActive(item.href)
                      ? "text-navy font-semibold"
                      : "text-foreground hover:text-navy"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2 text-foreground min-h-[44px]"
                  aria-label={`Call us at ${siteConfig.phone}`}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
                <Link
                  href="/book-a-call"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground min-h-[44px]"
                >
                  Let&apos;s Talk ↗
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
