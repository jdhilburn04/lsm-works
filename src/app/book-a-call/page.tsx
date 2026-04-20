import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig, promises, testimonials } from "@/content/data";

export const metadata: Metadata = {
  title: "Book a Call — Free 30-Min Growth Audit",
  description:
    "Schedule a free 30-minute growth audit with an LSM marketing strategist. No commitments, no pressure — just actionable insights.",
};

export default function BookACallPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center bg-dots">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Let&apos;s Talk</p>
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Book a Free 30-Minute Growth Audit
          </h1>
          <p className="text-lg text-muted-foreground">
            No commitments, no pressure. Just a conversation about your marketing goals and how we can help you hit them.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Calendar Embed */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-border bg-card p-8">
              <h2 className="font-[var(--font-outfit)] text-xl font-bold text-foreground mb-6">Pick a Time</h2>
              {/* Calendly embed placeholder */}
              <div className="aspect-[4/3] rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-secondary/20">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground font-medium">Calendar Embed Placeholder</p>
                  <p className="text-xs text-muted-foreground/60">
                    Replace with your Calendly or Cal.com embed:
                    <br />
                    <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">{siteConfig.calendlyUrl}</code>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-8">
            {/* What to expect */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground mb-4">What to Expect</h3>
              <ul className="space-y-3">
                {[
                  "A quick review of your current marketing",
                  "Identification of 2-3 quick win opportunities",
                  "A clear roadmap for growth",
                  "Honest answers — no hard sell",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Promises */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Our Pledge</h3>
              <ul className="space-y-3">
                {promises.map((p) => (
                  <li key={p.title} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span><strong className="text-foreground">{p.title}</strong> — {p.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-3">
              <h3 className="font-semibold text-foreground mb-2">Prefer to reach out directly?</h3>
              <a href={siteConfig.phoneHref} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.email}
              </a>
              {siteConfig.offices.map((office) => (
                <a key={office.city} href={office.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{office.address}, {office.cityState}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 border-t border-border bg-card">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              { q: "Is the growth audit really free?", a: "Yes, 100%. No hidden fees, no surprise invoices. It's a 30-minute conversation where we review your current marketing and identify quick-win opportunities." },
              { q: "What should I prepare before the call?", a: "Just have your website URL and a general idea of your marketing budget. We'll handle the rest — including pulling competitive data before the call." },
              { q: "How long until we see results?", a: "Most clients see initial results within the first 30 days. For SEO, meaningful organic growth typically takes 3-6 months." },
              { q: "Do you require long-term contracts?", a: "No. We work month-to-month because we believe in earning your business every month. Our results speak for themselves." },
              { q: "What industries do you work with?", a: "We specialize in franchise brands and multi-location businesses across 20+ industries — from home services to healthcare to retail." },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-lg border border-border bg-background p-6">
                <summary className="font-medium text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform duration-200 text-xl">+</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <blockquote className="text-xl text-foreground italic leading-relaxed">
            &ldquo;{testimonials[2].quote}&rdquo;
          </blockquote>
          <p className="text-sm text-muted-foreground mt-4">
            — {testimonials[2].name}, {testimonials[2].title} at {testimonials[2].company}
          </p>
        </div>
      </section>
    </div>
  );
}
