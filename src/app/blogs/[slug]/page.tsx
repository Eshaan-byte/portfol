import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blogPosts";
import FadeIn from "@/components/FadeIn";
import ScrollToTop from "@/components/ScrollToTop";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} — Shubham Pandey`,
      description: post.excerpt,
      type: "article",
      images: [{ url: post.image }],
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="page-shell min-h-screen">
      <ScrollToTop />
      <div className="global-ambient-bg" aria-hidden="true">
        <div className="ambient-blob ambient-blob-hero" />
        <div className="ambient-blob ambient-blob-tech" />
        <div className="ambient-blob ambient-blob-footer" />
      </div>
      <article className="container relative z-10 mx-auto px-6 py-10 md:py-14">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          All blogs
        </Link>

        <FadeIn as="header" className="mx-auto mt-16 max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="rounded-full border border-border px-3 py-1 text-foreground">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={14} />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-4xl font-light leading-tight text-foreground md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {post.intro}
          </p>
        </FadeIn>

        <FadeIn className="mx-auto mt-14 max-w-3xl" delay={0.15}>
          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-medium text-foreground">
                  {section.heading}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <aside className="mt-14 rounded-2xl border border-white/70 bg-white/55 p-6 shadow-sm backdrop-blur-xl">
            <p className="mb-4 text-sm text-muted-foreground font-serif-display italic">
              / Key takeaways
            </p>
            <ul className="space-y-3">
              {post.takeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex gap-3 text-sm leading-relaxed text-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </aside>
        </FadeIn>
      </article>
    </main>
  );
}
