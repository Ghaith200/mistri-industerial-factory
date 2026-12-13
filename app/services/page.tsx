import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { Reveal } from "@/app/components/MotionPrimitives";
import { SERVICES } from "@/app/lib/mistri-data";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Reconstructive paving, municipal hydraulics, highways, airport runways, deep excavation, and structural steel engineering.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        code="SERVICES // DIRECTORY"
        title="Industrial & Civil Engineering Services"
        subtitle="Specialized execution across transport corridors, aviation airfields, hydraulic networks, and heavy industrial plants."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delayMs={idx * 60}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="font-mono-tech absolute top-4 left-4 bg-[#0c0f12] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]">
                    {service.code}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="font-mono-tech text-[11px] tracking-[0.15em] text-[var(--ink-muted)] uppercase">
                    {service.category}
                  </span>
                  <h2 className="font-display mt-1.5 text-2xl font-bold uppercase text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {service.shortDescription}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-light)] pt-4">
                    {service.specs.slice(0, 2).map((spec) => (
                      <div key={spec.label}>
                        <div className="font-mono-tech text-[10px] text-[var(--ink-muted)] uppercase">
                          {spec.label}
                        </div>
                        <div className="text-xs font-bold text-[var(--ink-primary)]">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between text-xs font-bold tracking-[0.14em] text-[var(--accent)] uppercase">
                    <span>View Service Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
