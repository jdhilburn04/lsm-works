"use client";

import { Check, X } from "lucide-react";
import { comparisonTable } from "@/content/data";

export function ComparisonSection() {
  return (
    <section className="py-24 border-y border-border bg-card" aria-labelledby="comparison-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Why LSM</p>
          <h2 id="comparison-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-foreground">
            {comparisonTable.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {comparisonTable.subtitle}
          </p>
        </div>

        <div className="rounded-xl border border-border overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-3 bg-secondary/50">
            <div className="p-4 text-sm font-medium text-muted-foreground">Feature</div>
            <div className="p-4 text-sm font-semibold text-primary text-center border-x border-border bg-primary/5">LSM</div>
            <div className="p-4 text-sm font-medium text-muted-foreground text-center">Traditional Agency</div>
          </div>

          {/* Table Rows */}
          {comparisonTable.rows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 ${i < comparisonTable.rows.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="p-4 text-sm font-medium text-foreground flex items-center">
                {row.label}
                {row.needsConfirm && (
                  <span className="ml-2 text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">confirm</span>
                )}
              </div>
              <div className="p-4 text-sm text-foreground text-center border-x border-border bg-primary/5 flex items-center justify-center gap-2">
                <Check className="h-5 w-5 text-success shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{row.lsm}</span>
              </div>
              <div className="p-4 text-sm text-muted-foreground text-center flex items-center justify-center gap-2">
                <X className="h-5 w-5 text-destructive shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{row.traditional}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
