"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { Reveal } from "@/app/components/MotionPrimitives";
import { PROJECTS } from "@/app/lib/mistri-data";

const SECTORS = ["All", "Infrastructure", "Energy", "Aviation", "Industrial", "Civil"] as const;

export default function PortfolioPage() {
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("All");
  const filtered = sector === "All" ? PROJECTS : PROJECTS.filter((p) => p.sector === sector);

  return (
    <>
      <PageBanner
        code="PORTFOLIO // CASE STUDIES"
        title="Engineered Projects & Case Studies"
        subtitle="Selected heavy civil, energy substation, aviation, and industrial plant deliveries."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-light)] pb-6">
            <div className="flex flex-wrap gap-2">
              {SECTORS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSector(item)}
                  className={`px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                    sector === item
                      ? "bg-[#0c0f12] text-white"
                      : "border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[#0c0f12]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="font-mono-tech text-xs text-[var(--ink-muted)] uppercase">
              Showing {filtered.length} Projects
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 60}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group flex h-full flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="font-mono-tech absolute top-4 left-4 bg-[#0c0f12] px-2.5 py-1 text-[10px] font-bold text-[var(--accent)] uppercase">
                      {project.sector}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {project.code} · {project.year} · {project.location}
                    </div>
                    <h2 className="font-display mt-2 text-2xl font-bold uppercase text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border-light)] pt-4 text-xs font-bold tracking-[0.14em] text-[var(--accent)] uppercase">
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
