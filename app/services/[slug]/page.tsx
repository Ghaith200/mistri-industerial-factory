import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { SERVICE_GALLERY, SERVICES } from "@/app/lib/mistri-data";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageBanner
        code={`${service.code} // ${service.category}`}
        title={service.title}
        subtitle={service.shortDescription}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
              <Image
                src={service.galleryImage}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>

            <h2 className="font-display mt-8 text-3xl font-bold uppercase text-[var(--ink-primary)] sm:text-4xl">
              Technical Scope & Execution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {service.fullDescription}
            </p>

            {/* Specs Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {service.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-5"
                >
                  <div className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                    {spec.label}
                  </div>
                  <div className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-display mt-10 text-2xl font-bold uppercase text-[var(--ink-primary)]">
              Key Deliverables
            </h3>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-[var(--border-light)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--ink-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SERVICE_GALLERY.map((img, idx) => (
                <div key={idx} className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                  <Image
                    src={img}
                    alt={`${service.title} field reference ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
              <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                All Disciplines
              </span>
              <ul className="mt-4 divide-y divide-[var(--border-light)]">
                {SERVICES.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className={`flex items-center justify-between py-3 text-sm font-semibold transition-colors ${
                        item.slug === service.slug
                          ? "text-[var(--accent)]"
                          : "text-[var(--ink-primary)] hover:text-[var(--accent)]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {item.code}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0c0f12] p-7 text-white">
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent)] uppercase">
                Tender & Estimating
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold uppercase">
                Need a Technical Proposal?
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Share your drawings or site specifications with our pre-construction desk.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[var(--accent)] py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
