import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { TEAM_MEMBERS } from "@/app/lib/mistri-data";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);
  if (!member) return { title: "Team Member Not Found" };
  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio,
  };
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);
  if (!member) notFound();

  return (
    <>
      <PageBanner
        code={`LEADERSHIP // ${member.discipline}`}
        title={member.name}
        subtitle={member.role}
        breadcrumbs={[
          { label: "Team", href: "/team" },
          { label: member.name },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.5] overflow-hidden border border-[var(--border-light)] bg-neutral-200">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
              {member.experience} Field & Design Experience
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold uppercase text-[var(--ink-primary)] sm:text-4xl">
              Professional Profile
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {member.bio}
            </p>

            <h3 className="font-display mt-8 text-xl font-bold uppercase text-[var(--ink-primary)]">
              Certifications & Licensure
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {member.certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-2 border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  <Award className="h-4 w-4 text-[var(--accent)]" />
                  {cert}
                </span>
              ))}
            </div>

            <h3 className="font-display mt-10 text-xl font-bold uppercase text-[var(--ink-primary)]">
              Core Engineering Competencies
            </h3>
            <div className="mt-4 space-y-4">
              {member.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex justify-between text-xs font-bold uppercase">
                    <span>{skill.name}</span>
                    <span className="font-mono-tech text-[var(--accent)]">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full bg-[#0c0f12]"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-[var(--ink-primary)] uppercase hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Leadership Directory</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
