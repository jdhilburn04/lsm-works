"use client";

import { clientLogos } from "@/content/data";

export function TrustBadges() {
  return (
    <section className="py-16 border-b border-border" aria-label="Trusted by leading brands">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Trust Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
          {["Google Partner", "Meta Business Partner", "BBB Accredited"].map((badge) => (
            <div
              key={badge}
              className="flex h-16 w-40 items-center justify-center rounded-lg border border-border bg-secondary/30 px-4"
            >
              <span className="text-xs text-muted-foreground text-center">{badge}<br /><span className="text-[10px] opacity-60">Badge placeholder</span></span>
            </div>
          ))}
        </div>

        {/* Client logo marquee */}
        <div className="text-center mb-6">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Trusted by franchise brands nationwide
          </p>
        </div>
        <div className="overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div
                key={`${logo}-${i}`}
                className="mx-8 flex h-12 items-center justify-center rounded-md border border-border bg-secondary/20 px-6 shrink-0"
              >
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
