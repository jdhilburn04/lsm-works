import type { Metadata } from "next";
import { Megaphone, Search, Code, Cpu, Share2, Palette, ArrowRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/data";

export const metadata: Metadata = {
  title: "Services — Full-Service Digital Marketing",
  description:
    "Advertising campaigns, SEO, web development, custom software, social media, and creative content. Outcome-focused marketing for franchise brands.",
};

const iconMap: Record<string, React.ElementType> = { Megaphone, Search, Code, Cpu, Share2, Palette };

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">What We Do</p>
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Services Built for Growth
          </h1>
          <p className="text-lg text-muted-foreground">
            Every service we offer is designed around one goal: measurable business growth.
            No vanity metrics, no busywork — just results.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Megaphone;
            return (
              <div
                key={service.slug}
                id={service.slug}
                className={`flex flex-col lg:flex-row gap-8 items-start rounded-xl border border-border bg-card p-8 lg:p-12 ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-[var(--font-outfit)] text-2xl sm:text-3xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="inline-flex items-center gap-2 rounded-lg bg-success/10 px-4 py-2">
                    <span className="text-sm font-medium text-success">Outcome:</span>
                    <span className="text-sm text-foreground">{service.outcome}</span>
                  </div>
                </div>
                <div className="lg:w-80 shrink-0 w-full">
                  <div className="aspect-[4/3] rounded-lg bg-secondary/50 border border-border flex items-center justify-center">
                    <span className="text-sm text-muted-foreground/40">Service visual</span>
                  </div>
                  <Link
                    href="/book-a-call"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-accent transition-colors"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
