import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { BLOG_POSTS } from "@/app/lib/mistri-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageBanner
        code={`${post.category} // ${post.readTime}`}
        title={post.title}
        subtitle={`${post.date} · By ${post.author}, ${post.authorRole}`}
        breadcrumbs={[
          { label: "Journal", href: "/blog" },
          { label: post.category },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
              <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              <p className="text-lg font-medium text-[var(--ink-primary)]">{post.excerpt}</p>
              {post.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border-light)] pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--ink-secondary)] uppercase"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Engineering Journal</span>
              </Link>
            </div>
          </article>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
              <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                Author
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold uppercase">{post.author}</h2>
              <p className="text-sm text-[var(--ink-muted)]">{post.authorRole}</p>
            </div>

            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
              <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                Related Briefs
              </span>
              <div className="mt-4 space-y-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="block border-b border-[var(--border-light)] pb-4 last:border-none last:pb-0"
                  >
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      {item.category} · {item.date}
                    </div>
                    <h3 className="font-display mt-1 text-lg font-bold uppercase leading-snug hover:text-[var(--accent)]">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#0c0f12] p-7 text-white">
              <h3 className="font-display text-2xl font-bold uppercase">
                Discuss Your Project Scope
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Connect with our civil and structural engineering leads.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[var(--accent)] py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
              >
                <span>Contact Mistri</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
