import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/content/data";

export const metadata: Metadata = {
  title: "Case Studies — Real Results for Real Brands",
  description:
    "Explore how LSM drives measurable growth for franchise brands. Real clients, real metrics, real results.",
};

export default function CaseStudiesPage() {
  return (
    <div className="pt-24 pb-16">
      <section className="py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Work</p>
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Case Studies
          </h1>
          <p className="text-lg text-muted-foreground">
            Real clients. Real metrics. See how we drive measurable growth for franchise brands nationwide.
          </p>
        </div>
      </section>

      {/* Filterable grid */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {["All", ...Array.from(new Set(caseStudies.map((c) => c.industry)))].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  filter === "All"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <Link key={study.slug} href={`/case-studies/${study.slug}`} className="group block">
                <div className="rounded-xl border border-border bg-card overflow-hidden card-hover h-full flex flex-col">
                  <div className="aspect-[16/10] bg-secondary/50 flex items-center justify-center">
                    <span className="text-2xl font-bold text-muted-foreground/20 font-[var(--font-outfit)]">
                      {study.client}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">{study.industry}</span>
                      {study.services.slice(0, 2).map((s) => (
                        <span key={s} className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">{s}</span>
                      ))}
                    </div>
                    <h2 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors mb-2">
                      {study.client}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">{study.headline}</p>
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
                      {study.metrics.map((m, mi) => (
                        <div key={`${study.slug}-m-${mi}`} className="text-center">
                          <p className="font-[var(--font-jetbrains-mono)] text-sm font-bold text-primary">{m.value}</p>
                          <p className="text-[10px] text-muted-foreground leading-tight">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
