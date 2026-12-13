import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import footerLogo from "@/app/assets/Images/footer-logo_d0bb34712a.svg";
import { BRAND } from "@/app/lib/seo";
import { FOOTER_GALLERY, SERVICES } from "@/app/lib/mistri-data";

export function SiteFooter() {
  return (
    <footer className="bg-blueprint-dark relative border-t border-white/10 text-neutral-300">
      <div className="mistri-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Mistri Home">
              <Image src={footerLogo} alt="Mistri Engineering" width={145} height={35} className="h-8 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              Precision heavy civil, structural steel, and industrial infrastructure engineering since{" "}
              {BRAND.founded}. Built for resilience, safety, and measurable performance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-white/40"
              >
                Company Profile
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                { label: "About Mistri", href: "/about" },
                { label: "Our Capabilities", href: "/about-2" },
                { label: "Project Portfolio", href: "/portfolio" },
                { label: "Engineering Team", href: "/team" },
                { label: "Industrial Store", href: "/shop" },
                { label: "Journal & News", href: "/blog" },
                { label: "Technical FAQ", href: "/faq" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-neutral-400 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              Core Disciplines
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex items-center justify-between text-neutral-400 transition-colors hover:text-white"
                  >
                    <span>{service.title}</span>
                    <span className="font-mono-tech text-[10px] text-neutral-600">{service.code}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Field Gallery Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              Headquarters
            </h3>
            <div className="mt-5 space-y-3 text-sm text-neutral-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{BRAND.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <a href={`tel:${BRAND.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {BRAND.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                  {BRAND.email}
                </a>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-1.5">
              {FOOTER_GALLERY.map((img, idx) => (
                <Link
                  key={idx}
                  href="/portfolio"
                  className="group relative aspect-square overflow-hidden bg-white/5"
                >
                  <Image
                    src={img}
                    alt={`Mistri project highlight ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#080a0c]">
        <div className="mistri-container flex flex-col items-center justify-between gap-4 py-5 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName} Demo template content — replace with verified company records.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="hover:text-white">
              Compliance & FAQ
            </Link>
            <Link href="/contact" className="hover:text-white">
              Request Tender
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
