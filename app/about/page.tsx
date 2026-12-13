import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, CheckCircle2, Compass, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { AnimatedCounter, Reveal } from "@/app/components/MotionPrimitives";
import { ABOUT_IMAGES, COMPANY_STATS } from "@/app/lib/mistri-data";

export const metadata: Metadata = {
  title: "About Mistri",
  description:
    "Four decades of heavy civil engineering, structural steel fabrication, and turnkey industrial delivery since 1980.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        code="ABOUT // 01"
        title="Engineering Excellence Since 1980"
        subtitle="Built on structural rigor, disciplined site execution, and long-term industrial partnerships."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Story Split */}
      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal variant="clip" className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                <Image
                  src={ABOUT_IMAGES.story01}
                  alt="Mistri civil engineering crew"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative mt-10 aspect-[3/4] overflow-hidden bg-neutral-200">
                <Image
                  src={ABOUT_IMAGES.story02}
                  alt="Industrial steel structure"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
              Our Heritage
            </span>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.25rem)] font-bold uppercase leading-[1.02] text-[var(--ink-primary)]">
              From Regional Civil Contractor to International EPC Partner
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              Founded in 1980, Mistri began with a focused fleet of earthmoving equipment and a
              commitment to delivering municipal roadways on schedule. Today, our multidisciplinary
              divisions execute complex expressways, aviation runways, high-voltage substations, and
              automated manufacturing facilities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Every project is backed by in-house geotechnical engineering, BIM Level-3 modeling,
              and certified materials testing laboratories.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-5">
                <Compass className="h-6 w-6 text-[var(--accent)]" />
                <h3 className="font-display mt-3 text-xl font-bold uppercase">Our Mission</h3>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  Deliver resilient, zero-defect infrastructure through precision engineering and
                  uncompromising site safety.
                </p>
              </div>
              <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-5">
                <Award className="h-6 w-6 text-[var(--accent)]" />
                <h3 className="font-display mt-3 text-xl font-bold uppercase">Our Vision</h3>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  Set the benchmark for low-carbon, digitally coordinated heavy civil construction.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blueprint-dark py-20 text-white">
        <div className="mistri-container">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-[var(--accent)] pl-6">
                <div className="font-display text-4xl font-bold sm:text-5xl">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="mt-2 text-sm font-semibold text-white">{stat.label}</div>
                <div className="font-mono-tech mt-1 text-[10px] text-neutral-400 uppercase">
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Certifications */}
      <section className="bg-[var(--bg-surface)] py-20 lg:py-28">
        <div className="mistri-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
              Quality & Governance
            </span>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.15rem)] font-bold uppercase leading-[1.02]">
              Certified Systems For Mission-Critical Builds
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm text-[var(--ink-secondary)]">
              {[
                "ISO 9001 Quality Management & full concrete/steel traceability",
                "ISO 45001 Occupational Health & Safety zero-harm protocols",
                "ISO 14001 Environmental compliance & recycled aggregate programs",
                "In-house 3D GNSS machine control & robotic total-station surveying",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 bg-[#0c0f12] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[var(--accent)]"
              >
                <span>Meet Leadership</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#0c0f12] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-[#0c0f12] uppercase transition-colors hover:bg-[#0c0f12] hover:text-white"
              >
                <span>Request Credentials</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
              <Image
                src={ABOUT_IMAGES.story03}
                alt="Mistri quality assurance engineering"
                fill
                className="object-cover"
              />
              <div className="absolute right-6 bottom-6 flex items-center gap-3 bg-[#0c0f12]/90 px-5 py-3 text-white">
                <ShieldCheck className="h-6 w-6 text-[var(--accent)]" />
                <span className="font-mono-tech text-xs tracking-[0.14em] uppercase">
                  ISO Aligned Operations
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
