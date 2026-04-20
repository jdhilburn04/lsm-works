"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/content/data";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 section-navy bg-grid">
      {/* Subtle animated orbs — navy tones */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-navy-light/30 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Niche badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-white/80">
              Nashville &amp; Las Vegas&apos;s franchise marketing partner
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            A Marketing Agency with
            <br />
            <span className="text-primary">BIG-TIME REACH</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-white/70 leading-relaxed">
            {siteConfig.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-accent transition-colors duration-200 shadow-lg shadow-primary/25"
            >
              Let&apos;s Talk
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-medium text-white hover:bg-white/10 transition-colors duration-200"
            >
              See Our Results
            </Link>
          </div>

          {/* Social proof mini-stat */}
          <div className="flex items-center justify-center gap-8 pt-4">
            <div className="text-center">
              <p className="font-[var(--font-jetbrains-mono)] text-2xl font-bold text-white">200+</p>
              <p className="text-xs text-white/60">Happy Clients</p>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div className="text-center">
              <p className="font-[var(--font-jetbrains-mono)] text-2xl font-bold text-white">19+</p>
              <p className="text-xs text-white/60">Years Experience</p>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div className="text-center">
              <p className="font-[var(--font-jetbrains-mono)] text-2xl font-bold text-white">20+</p>
              <p className="text-xs text-white/60">Industries</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
