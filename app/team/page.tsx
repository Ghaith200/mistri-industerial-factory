import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { Reveal } from "@/app/components/MotionPrimitives";
import { TEAM_MEMBERS } from "@/app/lib/mistri-data";

export const metadata: Metadata = {
  title: "Engineering Team",
  description:
    "Meet Mistri's principal civil, structural, geotechnical, and HSE engineering leaders.",
};

export default function TeamPage() {
  return (
    <>
      <PageBanner
        code="LEADERSHIP // TEAM"
        title="Engineering Leadership"
        subtitle="Principal engineers, structural directors, and certified HSE specialists leading field execution."
        breadcrumbs={[{ label: "Team" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.slug} delayMs={idx * 60}>
              <Link
                href={`/team/${member.slug}`}
                className="group flex h-full flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/4] overflow-hidden bg-neutral-200">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="font-mono-tech absolute bottom-4 left-4 bg-[#0c0f12]/90 px-3 py-1 text-[10px] font-bold text-[var(--accent)] uppercase">
                    {member.experience}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    {member.discipline}
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-bold uppercase text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-[var(--accent)]">{member.role}</p>
                  <p className="mt-3 flex-1 text-sm text-[var(--ink-secondary)]">{member.bio}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-light)] pt-4 text-xs font-bold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
                    <span>View Credentials</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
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
