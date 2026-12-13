"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  Menu,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import logoLight from "@/app/assets/Images/logo-light_d8644dde7c.svg";
import { BRAND } from "@/app/lib/seo";
import { SERVICES } from "@/app/lib/mistri-data";
import { useCart } from "./CartContext";

interface NavDropdownItem {
  label: string;
  href: string;
  tag?: string;
}

const NAV_GROUPS: {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    items: [
      { label: "Company Overview", href: "/about", tag: "01" },
      { label: "Capabilities & Heritage", href: "/about-2", tag: "02" },
      { label: "Engineering Team", href: "/team", tag: "03" },
      { label: "Technical FAQ", href: "/faq", tag: "04" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    items: [
      { label: "All Engineering Services", href: "/services", tag: "ALL" },
      ...SERVICES.slice(0, 5).map((s) => ({
        label: s.title,
        href: `/services/${s.slug}`,
        tag: s.code,
      })),
    ],
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    items: [
      { label: "Project Showcase", href: "/portfolio", tag: "GRID" },
      { label: "Northern Freight Corridor", href: "/portfolio/northern-freight-highway-corridor", tag: "PRJ-104" },
      { label: "Kinetix 400kV Substation", href: "/portfolio/kinetix-400kv-power-substation", tag: "PRJ-108" },
      { label: "Runway 09L Rehabilitation", href: "/portfolio/meridian-runway-09l-rehabilitation", tag: "PRJ-112" },
    ],
  },
  {
    label: "Shop",
    href: "/shop",
    items: [
      { label: "Industrial Equipment Store", href: "/shop", tag: "CAT" },
      { label: "Shopping Cart", href: "/cart", tag: "BAG" },
      { label: "Checkout", href: "/checkout", tag: "PAY" },
    ],
  },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Route changes close transient navigation state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40">
      {/* Top Utility Bar */}
      <div
        className={`hidden border-b border-white/10 bg-[#080a0c] text-neutral-300 transition-all duration-300 lg:block ${
          scrolled ? "h-0 overflow-hidden border-none opacity-0" : "h-9 opacity-100"
        }`}
      >
        <div className="mistri-container flex h-full items-center justify-between text-[11px] tracking-[0.06em]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
              {BRAND.hours}
            </span>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
              {BRAND.email}
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-[var(--accent)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
              {BRAND.phone}
            </a>
            <span className="font-mono-tech text-[10px] text-neutral-500 uppercase">
              ISO 9001 · ISO 45001
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-white/12 bg-[#0c0f12]/95 shadow-2xl backdrop-blur-md"
            : "border-white/12 bg-[#0c0f12]/65 backdrop-blur-sm"
        }`}
      >
        <div className="mistri-container flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="relative flex shrink-0 items-center" aria-label="Mistri Home">
            <Image
              src={logoLight}
              alt="Mistri Engineering"
              width={137}
              height={33}
              priority
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_GROUPS.map((group) => {
              const active = isActive(group.href);
              const hasDropdown = Boolean(group.items?.length);
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(group.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <Link
                    href={group.href}
                    className={`group relative inline-flex items-center gap-1 px-3.5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                      active ? "text-white" : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    <span>{group.label}</span>
                    {hasDropdown && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:rotate-180" />
                    )}
                    <span
                      className={`absolute right-3.5 bottom-1 left-3.5 h-[2px] bg-[var(--accent)] transition-transform duration-300 origin-left ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>

                  {hasDropdown && openDropdown === group.label && (
                    <div className="absolute top-full left-0 w-72 pt-2">
                      <div className="border border-white/12 bg-[#12161b] p-2 shadow-2xl">
                        {group.items!.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/6 hover:text-white"
                          >
                            <span>{item.label}</span>
                            {item.tag && (
                              <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                                {item.tag}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              aria-label={`Shopping cart with ${totalItems} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/5 text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
            >
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="font-mono-tech absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center bg-[var(--accent)] px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              href="/contact"
              className="hidden items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-all hover:bg-[var(--accent-hover)] sm:inline-flex"
            >
              <span>Get Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/5 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto bg-[#0c0f12] p-6 text-white lg:hidden">
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_GROUPS.map((group) => (
              <div key={group.label} className="py-3">
                <div className="flex items-center justify-between">
                  <Link
                    href={group.href}
                    className={`font-display text-2xl font-semibold uppercase tracking-wide ${
                      isActive(group.href) ? "text-[var(--accent)]" : "text-white"
                    }`}
                  >
                    {group.label}
                  </Link>
                </div>
                {group.items && (
                  <div className="mt-2 grid grid-cols-1 gap-1.5 pl-3 border-l border-white/15">
                    {group.items.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="py-1 text-sm text-neutral-300 hover:text-white"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 border-t border-white/15 pt-6">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 bg-[var(--accent)] py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <span>{BRAND.phone}</span>
              <span>{BRAND.email}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
