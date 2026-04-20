"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/content/data";

export function InsightsPreview() {
  return (
    <section className="py-24 border-t border-border bg-card" aria-labelledby="insights-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Insights</p>
            <h2 id="insights-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-foreground">
              Latest from the Blog
            </h2>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-primary hover:text-accent font-medium transition-colors shrink-0"
          >
            View all articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}`} className="group block">
              <article className="rounded-xl border border-border bg-background overflow-hidden card-hover h-full flex flex-col">
                {/* Thumbnail placeholder */}
                <div className="aspect-[16/9] bg-secondary/50 flex items-center justify-center">
                  <span className="text-xs text-muted-foreground/40 uppercase tracking-widest">{post.category}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <p className="text-xs text-muted-foreground mt-4">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
