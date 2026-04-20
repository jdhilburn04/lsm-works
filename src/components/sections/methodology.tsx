"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardCheck, Wrench, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import { methodology } from "@/content/data";

const iconMap: Record<string, React.ElementType> = { ClipboardCheck, Wrench, Rocket, TrendingUp };

export function MethodologySection() {
  return (
    <section className="py-24 bg-dots" id="method" aria-labelledby="method-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Process</p>
          <h2 id="method-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            {methodology.name}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {methodology.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {methodology.steps.map((step, i) => {
            const Icon = iconMap[step.icon] || ClipboardCheck;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative rounded-xl border border-border bg-card p-8 card-hover"
              >
                <span className="font-[var(--font-jetbrains-mono)] text-5xl font-bold text-secondary/80 absolute top-4 right-4">
                  {step.number}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-6">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-outfit)] text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/method"
            className="inline-flex items-center gap-2 text-primary hover:text-accent font-medium transition-colors"
          >
            Learn more about our methodology
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
