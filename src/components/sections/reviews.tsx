"use client";

import { Star, ExternalLink } from "lucide-react";
import { siteConfig } from "@/content/data";

export function ReviewSection() {
  return (
    <section className="py-24" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Google Reviews</p>
        <h2 id="reviews-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-foreground mb-8">
          Rated {siteConfig.googleRating} Stars on Google
        </h2>

        {/* Star display */}
        <div className="flex items-center justify-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-8 w-8 ${star <= Math.floor(siteConfig.googleRating) ? "text-yellow-400 fill-yellow-400" : "text-border"}`}
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="text-lg text-muted-foreground mb-2">
          <span className="font-[var(--font-jetbrains-mono)] text-3xl font-bold text-foreground metric-glow">
            {siteConfig.googleRating}
          </span>
          <span className="text-muted-foreground"> / 5.0</span>
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Based on {siteConfig.googleReviewCount} Google reviews
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={siteConfig.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-accent transition-colors"
          >
            <Star className="h-4 w-4" aria-hidden="true" />
            Leave Us a Review
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Read all reviews on Google
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
