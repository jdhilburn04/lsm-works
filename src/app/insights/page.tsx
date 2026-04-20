import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { blogPosts } from "@/content/data";

export const metadata: Metadata = {
  title: "Insights — Digital Marketing Blog",
  description:
    "Actionable insights on franchise marketing, Google Ads, SEO, and growth strategies from the LSM team.",
};

export default function InsightsPage() {
  return (
    <div className="pt-24 pb-16">
      <section className="py-16 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Blog</p>
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Insights
          </h1>
          <p className="text-lg text-muted-foreground">
            Actionable strategies, industry trends, and lessons learned from driving growth for franchise brands.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}`} className="group block">
              <article className="flex flex-col sm:flex-row gap-6 rounded-xl border border-border bg-card p-6 card-hover">
                <div className="sm:w-48 shrink-0 aspect-[16/9] sm:aspect-[4/3] rounded-lg bg-secondary/50 flex items-center justify-center">
                  <span className="text-xs text-muted-foreground/40 uppercase tracking-widest">{post.category}</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">{post.category}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Last updated signal */}
      <div className="text-center py-8">
        <p className="text-xs text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>
    </div>
  );
}
