import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/content/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="pt-24 pb-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Insights
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">{post.category}</span>
          <span className="text-xs text-muted-foreground">{post.readingTime}</span>
          <span className="text-xs text-muted-foreground">
            {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </span>
        </div>

        <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-foreground mb-6">{post.title}</h1>
        <p className="text-lg text-muted-foreground mb-12">{post.excerpt}</p>

        {/* Article body placeholder */}
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground leading-relaxed">
          <p>
            This is a placeholder article. Replace this content with your real blog post copy.
            The article infrastructure is built — you just need to add the actual content.
          </p>
          <p>
            You can write content directly in this component, or better yet, move to MDX files
            in the <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-sm">/content</code> directory
            for a more editor-friendly workflow.
          </p>
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">Article body content goes here</p>
            <p className="text-xs text-muted-foreground/60 mt-2">Replace with real article copy in /content directory</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-xl border border-border bg-card p-8 text-center">
          <h2 className="font-[var(--font-outfit)] text-xl font-bold text-foreground mb-3">Want Growth Like This?</h2>
          <p className="text-muted-foreground mb-4">Let&apos;s talk about what&apos;s possible for your business.</p>
          <Link
            href="/book-a-call"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-accent transition-colors"
          >
            Book a Free Growth Audit
          </Link>
        </div>
      </article>
    </div>
  );
}
