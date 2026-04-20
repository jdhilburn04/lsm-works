import type { Metadata } from "next";
import Link from "next/link";
import { User } from "lucide-react";
import { team, testimonials, stats } from "@/content/data";

export const metadata: Metadata = {
  title: "About LSM — Our Story & Team",
  description:
    "Founded in 2006, LSM grew from a Nashville kitchen table into a full-service advertising agency serving franchise brands nationwide.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">About LSM</p>
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Big Results. Boutique Feel.
          </h1>
          <p className="text-lg text-muted-foreground">
            Don&apos;t let our size deceive you. At LSM, we may be a boutique full-service advertising agency, but our reach is mighty.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 border-y border-border bg-card">
        <div className="mx-auto max-w-4xl px-4 grid grid-cols-3 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-[var(--font-jetbrains-mono)] text-3xl sm:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 space-y-6 text-muted-foreground leading-relaxed">
          <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground">Our Story</h2>
          <p>
            LSM was founded by Trevor Emerson in 2006. The company, then known as Local Search Masters, initially focused on providing small businesses in the Nashville area with local search engine optimization. Based out of a kitchen and entirely self-funded, this early incarnation of LSM involved a lot of cold calls to local business owners.
          </p>
          <p>
            During these discussions, it became clear that being an SEO agency alone wasn&apos;t enough: these companies needed extensive advertising and digital marketing solutions. Over the next several years, we began expanding the scope of our marketing services and were soon attracting clients from outside the state.
          </p>
          <p>
            The formula — a combination of down-to-earth transparency and powerful, enterprise-grade analytical insights — proved successful with businesses of all sizes, including multi-location franchisors. As a franchise marketing agency, we provided tailored marketing services that elevated franchise businesses to new heights.
          </p>
          <p>
            By 2018, the company had formally adopted its shorthand name and expanded services to include web design, advertising campaign management, branding, and more. Today, LSM is a full-service advertising agency with 30+ employees, based out of Nashville, TN; Denver, CO; and Las Vegas, NV.
          </p>

          <h2 className="font-[var(--font-outfit)] text-2xl font-bold text-foreground pt-8">Our Vision</h2>
          <p>
            Businesses of all sizes deserve access to trusted, transparent, enterprise-level advertising and digital marketing. Our vision is to facilitate that via data-driven, high-ROI integrated solutions.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-outfit)] text-3xl font-bold text-foreground text-center mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.slug} className="rounded-xl border border-border bg-background p-6 text-center card-hover">
                <div className="h-24 w-24 rounded-full bg-secondary border-2 border-border flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{member.name}</h3>
                <p className="text-sm text-primary mb-3">{member.title}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-[var(--font-outfit)] text-3xl font-bold text-foreground text-center mb-12">They Love Us</h2>
          <div className="space-y-8">
            {testimonials.slice(0, 3).map((t, i) => (
              <blockquote key={i} className="rounded-xl border border-border bg-card p-8">
                <p className="text-foreground leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-sm text-muted-foreground mt-4">— {t.name}, {t.title} at {t.company}</p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-border bg-card text-center">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="font-[var(--font-outfit)] text-3xl font-bold text-foreground mb-4">Interested in Working Together?</h2>
          <Link
            href="/book-a-call"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-accent transition-colors"
          >
            Book a Strategy Call
          </Link>
        </div>
      </section>
    </div>
  );
}
