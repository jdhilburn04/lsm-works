"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/content/data";

export function PortfolioGrid() {
  return (
    <section className="py-24" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Work</p>
            <h2 id="portfolio-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-foreground">
              Results That Matter
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl">
              Real clients. Real metrics. Real growth.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-primary hover:text-accent font-medium transition-colors shrink-0"
          >
            View all case studies
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.3, delay: (i % 6) * 0.05 }}
            >
              <Link href={`/case-studies/${study.slug}`} className="group block">
                <div className="relative rounded-xl border border-border bg-card overflow-hidden card-hover">
                  {/* Thumbnail placeholder */}
                  <div className="aspect-[16/10] bg-secondary/50 flex items-center justify-center">
                    <span className="text-3xl font-bold text-muted-foreground/20 font-[var(--font-outfit)]">
                      {study.client}
                    </span>
                  </div>

                  {/* Hover overlay with metrics */}
                  <div className="absolute inset-0 bg-navy/95 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-6">
                    <p className="text-sm text-white/70 mb-4 text-center">{study.headline}</p>
                    <div className="space-y-2 w-full">
                      {study.metrics.map((metric, mi) => (
                        <div key={`${study.slug}-${mi}`} className="flex items-center justify-between text-white">
                          <span className="text-xs opacity-80">{metric.label}</span>
                          <span className="font-[var(--font-jetbrains-mono)] text-lg font-bold">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Info bar */}
                  <div className="p-5">
                    <p className="text-xs text-muted-foreground mb-1">{study.industry}</p>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {study.client}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{study.headline}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
