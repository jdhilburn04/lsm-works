import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { caseStudies } from "@/content/data";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: `${cs.client} — ${cs.headline}`,
    description: cs.challenge,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const otherStudies = caseStudies.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <div className="pt-24 pb-16">
      {/* Back */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Case Studies
        </Link>
      </div>

      {/* Hero */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {study.services.map((s) => (
              <span key={s} className="text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full">{s}</span>
            ))}
            <span className="text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">{study.industry}</span>
          </div>
          <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {study.client}
          </h1>
          <p className="text-xl text-muted-foreground">{study.headline}</p>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="border-y border-border bg-card py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 text-center">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-[var(--font-jetbrains-mono)] text-3xl sm:text-4xl font-bold text-primary metric-glow">{m.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge → Solution → Results */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground mb-4">The Challenge</h2>
            <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
          </div>
          <div>
            <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground mb-4">Our Approach</h2>
            <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
          </div>
          <div>
            <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground mb-4">The Results</h2>
            <p className="text-muted-foreground leading-relaxed">{study.resultSummary}</p>
            {/* Screenshot placeholders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="aspect-[16/10] rounded-lg bg-secondary/50 border border-border flex items-center justify-center">
                <span className="text-xs text-muted-foreground/40">Screenshot placeholder</span>
              </div>
              <div className="aspect-[16/10] rounded-lg bg-secondary/50 border border-border flex items-center justify-center">
                <span className="text-xs text-muted-foreground/40">Screenshot placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-border bg-card text-center">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground mb-4">Want results like these?</h2>
          <p className="text-muted-foreground mb-6">Book a free 30-minute growth audit and let&apos;s see what&apos;s possible.</p>
          <Link
            href="/book-a-call"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-accent transition-colors"
          >
            Book a Free Growth Audit
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* More Work */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground mb-8">More Case Studies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherStudies.map((cs) => (
              <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className="group block">
                <div className="rounded-xl border border-border bg-card p-6 card-hover">
                  <p className="text-xs text-muted-foreground mb-1">{cs.industry}</p>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{cs.client}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{cs.headline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
