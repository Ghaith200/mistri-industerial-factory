import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cpu, HardHat, Layers, Truck } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { Reveal } from "@/app/components/MotionPrimitives";
import { ABOUT_IMAGES } from "@/app/lib/mistri-data";

export const metadata: Metadata = {
  title: "Capabilities & Heritage",
  description:
    "Explore Mistri's self-performed heavy civil fleet, BIM digital engineering, and industrial plant capabilities.",
};

export default function AboutTwoPage() {
  return (
    <>
      <PageBanner
        code="ABOUT // 02"
        title="Industrial Capabilities & Fleet"
        subtitle="Integrated engineering, heavy equipment ownership, and turnkey EPC execution under one roof."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Capabilities" },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Truck,
                code: "CAP-01",
                title: "Owned Heavy Fleet",
                desc: "GPS-guided excavators, slipform pavers, and mobile batching plants for zero-delay mobilization.",
              },
              {
                icon: Cpu,
                code: "CAP-02",
                title: "BIM & Digital Twin",
                desc: "LOD 400 structural steel and MEP clash coordination before fabrication begins.",
              },
              {
                icon: Layers,
                code: "CAP-03",
                title: "Materials Testing Lab",
                desc: "In-house asphalt Marshall stability, flexural concrete beam, and soil compaction labs.",
              },
              {
                icon: HardHat,
                code: "CAP-04",
                title: "24/7 Airfield & Rail",
                desc: "Rapid-cure overnight possession crews trained for live-corridor rehabilitations.",
              },
            ].map((cap, idx) => (
              <Reveal key={cap.code} delayMs={idx * 70}>
                <div className="h-full border border-[var(--border-light)] bg-[var(--bg-surface)] p-7">
                  <div className="flex items-center justify-between">
                    <cap.icon className="h-7 w-7 text-[var(--accent)]" />
                    <span className="font-mono-tech text-xs text-[var(--ink-muted)]">{cap.code}</span>
                  </div>
                  <h2 className="font-display mt-5 text-2xl font-bold uppercase text-[var(--ink-primary)]">
                    {cap.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {cap.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-12 border border-[var(--border-light)] bg-[var(--bg-surface)] p-8 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                <Image
                  src={ABOUT_IMAGES.exp03}
                  alt="Heavy civil engineering site"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                Turnkey Delivery
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold uppercase sm:text-4xl">
                Single-Point Accountability From Excavation to Handover
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Whether delivering a 24 km freight highway or a 400kV substation, our pre-construction
                and field engineering teams operate on unified schedules, transparent cost controls,
                and real-time QA documentation.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 bg-[#0c0f12] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent)]"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 border border-[#0c0f12] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-[#0c0f12] uppercase hover:bg-[#0c0f12] hover:text-white"
                >
                  <span>View Case Studies</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
