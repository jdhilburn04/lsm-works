import type { Metadata } from "next";
import { ClipboardCheck, Wrench, Rocket, TrendingUp } from "lucide-react";
import Link from "next/link";
import { methodology } from "@/content/data";

export const metadata: Metadata = {
  title: "The LSM Growth Loop — Our Methodology",
  description:
    "Audit → Build → Launch → Scale. Our proven 4-step framework for sustainable, measurable growth for franchise brands.",
};

const iconMap: Record<string, React.ElementType> = { ClipboardCheck, Wrench, Rocket, TrendingUp };

export default function MethodPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center bg-dots">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Process</p>
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold text-foreground mb-6">
            {methodology.name}
          </h1>
          <p className="text-lg text-muted-foreground">
            {methodology.tagline}
          </p>
        </div>
      </section>

      {/* Steps Detail */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-20">
          {methodology.steps.map((step, i) => {
            const Icon = iconMap[step.icon] || ClipboardCheck;
            return (
              <div key={step.title} className={`flex flex-col lg:flex-row gap-8 items-start ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className="lg:w-1/3 shrink-0">
                  <div className="rounded-xl border border-border bg-card p-8 text-center">
                    <span className="font-[var(--font-jetbrains-mono)] text-6xl font-bold text-primary/20">{step.number}</span>
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 mx-auto mt-4">
                      <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                    </div>
                    <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground mt-4">{step.title}</h2>
                  </div>
                </div>
                <div className="flex-1 space-y-4 lg:pt-6">
                  <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      Data-driven approach tailored to your specific market
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      Transparent reporting at every stage
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      Clear milestones and deliverables
                    </li>
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-border bg-card text-center">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="font-[var(--font-outfit)] text-3xl font-bold text-foreground mb-4">Start Your Growth Loop</h2>
          <p className="text-muted-foreground mb-6">
            Every engagement begins with a free 30-minute audit. No commitments — just clarity.
          </p>
          <Link
            href="/book-a-call"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-accent transition-colors"
          >
            Book a Free Growth Audit
          </Link>
        </div>
      </section>
    </div>
  );
}
