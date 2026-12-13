import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { PROJECTS } from "@/app/lib/mistri-data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageBanner
        code={`${project.code} // ${project.sector}`}
        title={project.title}
        subtitle={project.summary}
        breadcrumbs={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
                <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                  01 // Engineering Challenge
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.challenge}
                </p>
              </div>
              <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
                <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                  02 // Technical Solution
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.solution}
                </p>
              </div>
            </div>

            <h2 className="font-display mt-10 text-2xl font-bold uppercase text-[var(--ink-primary)]">
              Site Documentation Gallery
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.gallery.map((img, idx) => (
                <div key={idx} className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                  <Image
                    src={img}
                    alt={`${project.title} gallery ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
              <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                Project Dossier
              </span>
              <dl className="mt-4 divide-y divide-[var(--border-light)] text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--ink-muted)]">Client</dt>
                  <dd className="font-semibold text-[var(--ink-primary)]">{project.client}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--ink-muted)]">Location</dt>
                  <dd className="font-semibold text-[var(--ink-primary)]">{project.location}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--ink-muted)]">Completion</dt>
                  <dd className="font-semibold text-[var(--ink-primary)]">{project.year}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--ink-muted)]">Sector</dt>
                  <dd className="font-semibold text-[var(--ink-primary)]">{project.sector}</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3 border-t border-[var(--border-light)] pt-5">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                      {m.label}
                    </span>
                    <span className="font-display text-xl font-bold text-[var(--ink-primary)]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0c0f12] p-7 text-white">
              <h3 className="font-display text-2xl font-bold uppercase">
                Commission a Similar Build
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Discuss scope, schedule, and pre-construction feasibility with our engineers.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[var(--accent)] py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
              >
                <span>Start Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
