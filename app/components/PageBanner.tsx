import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PAGE_BANNER_IMAGE } from "@/app/lib/mistri-data";

interface PageBannerProps {
  code: string;
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageBanner({ code, title, subtitle, breadcrumbs }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-dark)] pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
      <Image
        src={PAGE_BANNER_IMAGE}
        alt=""
        fill
        priority
        className="object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0c0f12] via-[#0c0f12]/85 to-[#0c0f12]/55"
      />
      <div
        aria-hidden="true"
        className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="mistri-container relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-neutral-400">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              <ChevronRight className="h-3.5 w-3.5 text-[var(--accent)]" />
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="inline-block h-[2px] w-8 bg-[var(--accent)]" />
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
            {code}
          </span>
        </div>

        <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.98] tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
