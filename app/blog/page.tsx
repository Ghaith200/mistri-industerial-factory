"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { BLOG_POSTS } from "@/app/lib/mistri-data";

const BLOG_CATEGORIES = ["All", "Infrastructure", "Engineering", "Safety", "Sustainability"] as const;

export default function BlogPage() {
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <PageBanner
        code="JOURNAL // INSIGHTS"
        title="Engineering Journal & Technical Briefs"
        subtitle="Field reports, materials engineering notes, and safety leadership from Mistri project sites."
        breadcrumbs={[{ label: "Journal" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-light)] pb-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                    category === cat
                      ? "bg-[#0c0f12] text-white"
                      : "border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[#0c0f12]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search engineering articles"
                className="w-full border border-[var(--border-light)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-10 text-sm"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-12 border border-[var(--border-light)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--ink-secondary)]">
              No articles matched your filter. Try clearing your search term.
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="font-mono-tech absolute top-4 left-4 bg-[#0c0f12] px-2.5 py-1 text-[10px] font-bold text-white uppercase">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {post.date} · {post.readTime}
                    </div>
                    <h2 className="font-display mt-2 text-2xl font-bold uppercase leading-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm text-[var(--ink-secondary)]">{post.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border-light)] pt-4 text-xs font-bold tracking-[0.14em] text-[var(--accent)] uppercase">
                      <span>Read Article</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
