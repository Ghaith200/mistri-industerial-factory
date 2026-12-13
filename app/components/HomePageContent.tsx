"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  HardHat,
  Layers,
  Quote,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import {
  ABOUT_IMAGES,
  BLOG_POSTS,
  COMPANY_STATS,
  HERO_SLIDES,
  PARTNER_LOGOS,
  PRODUCTS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "@/app/lib/mistri-data";
import { AnimatedCounter, Reveal } from "./MotionPrimitives";
import { useCart } from "./CartContext";

const PORTFOLIO_SECTORS = ["All", "Infrastructure", "Energy", "Aviation", "Industrial", "Civil"] as const;

export default function HomePageContent() {
  const { addItem } = useCart();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSector, setActiveSector] = useState<(typeof PORTFOLIO_SECTORS)[number]>("All");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const filteredProjects =
    activeSector === "All"
      ? PROJECTS.slice(0, 6)
      : PROJECTS.filter((p) => p.sector === activeSector);

  const handleQuickAdd = (product: (typeof PRODUCTS)[number]) => {
    addItem(product, 1);
    setAddedSlug(product.slug);
    window.setTimeout(() => {
      setAddedSlug((curr) => (curr === product.slug ? null : curr));
    }, 1500);
  };

  const currentSlide = HERO_SLIDES[activeSlide];
  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[680px] h-[100svh] max-h-[960px] items-center overflow-hidden bg-[#0c0f12] pt-24 pb-20 text-white">
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = index === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isCurrent ? "z-0 opacity-100" : "pointer-events-none -z-10 opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                className={`object-cover object-center ${isCurrent ? "animate-hero-zoom" : ""}`}
              />
            </div>
          );
        })}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0c0f12]/95 via-[#0c0f12]/72 to-[#0c0f12]/35"
        />
        <div
          aria-hidden="true"
          className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="mistri-container relative z-10 grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div key={currentSlide.id} className="lg:col-span-8">
            <div className="animate-hero-line flex items-center gap-3" style={{ animationDelay: "40ms" }}>
              <span className="inline-block h-[2px] w-10 bg-[var(--accent)]" />
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
                {currentSlide.code}
              </span>
              <span className="hidden font-mono-tech text-xs tracking-[0.16em] text-neutral-400 uppercase sm:inline">
                · {currentSlide.eyebrow}
              </span>
            </div>

            <h1
              className="font-display animate-hero-line mt-5 text-[clamp(3rem,7.2vw,6.25rem)] font-bold uppercase leading-[0.94] tracking-tight text-white"
              style={{ animationDelay: "140ms" }}
            >
              {currentSlide.headlineTop}
              <span className="block text-[var(--accent)]">{currentSlide.headlineAccent}</span>
            </h1>

            <p
              className="animate-hero-line mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              {currentSlide.description}
            </p>

            <div
              className="animate-hero-line mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "340ms" }}
            >
              <Link
                href={currentSlide.primaryCta.href}
                className="inline-flex items-center gap-2.5 bg-[var(--accent)] px-7 py-4 text-xs font-bold tracking-[0.16em] text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
              >
                <span>{currentSlide.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href={currentSlide.secondaryCta.href}
                className="inline-flex items-center gap-2.5 border border-white/25 bg-white/5 px-7 py-4 text-xs font-bold tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-[#0c0f12]"
              >
                <span>{currentSlide.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          {/* Right Slide Telemetry & Controls */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:justify-end">
            <div className="w-full max-w-xs border border-white/15 bg-[#0c0f12]/80 p-6 backdrop-blur-md">
              <div className="font-mono-tech text-[11px] tracking-[0.18em] text-neutral-400 uppercase">
                Active Division Metric
              </div>
              <div className="font-display mt-2 text-5xl font-bold text-white">
                {currentSlide.metric.value}
              </div>
              <div className="mt-1 text-sm text-neutral-300">{currentSlide.metric.label}</div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 transition-all ${
                        idx === activeSlide
                          ? "w-8 bg-[var(--accent)]"
                          : "w-3 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Slide Dots */}
        <div className="absolute right-4 bottom-6 left-4 z-10 flex items-center justify-between lg:hidden">
          <div className="flex gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 transition-all ${
                  idx === activeSlide ? "w-8 bg-[var(--accent)]" : "w-3 bg-white/30"
                }`}
              />
            ))}
          </div>
          <span className="font-mono-tech text-[11px] text-neutral-400">
            0{activeSlide + 1} / 0{HERO_SLIDES.length}
          </span>
        </div>
      </section>

      {/* 2. PARTNER / TRUST MARQUEE */}
      <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-8">
        <div className="mistri-container mb-4 flex items-center justify-between">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--ink-muted)] uppercase">
            Trusted by Regional Infrastructure & Energy Leaders
          </span>
          <span className="hidden font-mono-tech text-[11px] text-[var(--ink-muted)] sm:inline">
            CERTIFIED EPC PARTNER
          </span>
        </div>
        <div className="overflow-hidden">
          <div className="animate-partner-scroll items-center gap-16 py-2">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="flex h-12 w-36 shrink-0 items-center justify-center opacity-65 grayscale transition-all hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={partner.image}
                  alt={partner.name}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION & STATS */}
      <section className="bg-blueprint-light py-20 lg:py-28">
        <div className="mistri-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Architectural Image Composition */}
            <Reveal variant="clip" className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                  <Image
                    src={ABOUT_IMAGES.aboutPhoto01}
                    alt="Mistri civil engineering site operations"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative mt-4 ml-auto w-3/4 border-4 border-[var(--bg-canvas)] bg-white shadow-xl sm:-mt-24 sm:w-2/3">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={ABOUT_IMAGES.aboutPhoto02}
                      alt="Precision structural engineering inspection"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="absolute top-6 left-6 bg-[#0c0f12] px-5 py-4 text-white shadow-lg">
                  <div className="font-display text-4xl font-bold leading-none text-[var(--accent)]">
                    1980
                  </div>
                  <div className="font-mono-tech mt-1 text-[10px] tracking-[0.16em] text-neutral-300 uppercase">
                    Established
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Narrative */}
            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[var(--accent)]" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                  01 // Who We Are
                </span>
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold uppercase leading-[1.02] text-[var(--ink-primary)]">
                We Take You To The Next Level of Industrial Solutions.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
                For over four decades, Mistri has engineered the physical backbone of regional commerce—delivering
                multi-lane highways, aviation runways, high-voltage substations, and heavy manufacturing
                complexes with disciplined project controls.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Zero-Harm HSE Culture",
                    desc: "ISO 45001 aligned safety protocols across every active jobsite.",
                  },
                  {
                    icon: Compass,
                    title: "BIM & 3D GNSS Precision",
                    desc: "Digital twin coordination and laser-guided earthworks.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-5"
                  >
                    <item.icon className="h-6 w-6 text-[var(--accent)]" />
                    <h3 className="font-display mt-3 text-xl font-semibold uppercase text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#0c0f12] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[var(--accent)]"
                >
                  <span>About Our Company</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about-2"
                  className="inline-flex items-center gap-2 border border-[var(--border-light)] bg-[var(--bg-surface)] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[#0c0f12]"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Animated Stats Strip */}
          <div className="mt-16 grid grid-cols-2 gap-px border border-[var(--border-light)] bg-[var(--border-light)] lg:grid-cols-4">
            {COMPANY_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delayMs={idx * 70}
                className="bg-[var(--bg-surface)] p-6 sm:p-8"
              >
                <div className="font-display text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
                  {stat.label}
                </div>
                <div className="font-mono-tech mt-1 text-[10px] text-[var(--ink-muted)] uppercase">
                  {stat.note}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE ENGINEERING SERVICES */}
      <section className="bg-blueprint-dark py-20 text-white lg:py-28">
        <div className="mistri-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[var(--accent)]" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                  02 // Engineering Services
                </span>
              </div>
              <h2 className="font-display mt-3 max-w-2xl text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold uppercase leading-[1.02]">
                Best-In-Class Civil & Industrial Execution
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
            >
              <span>View All Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 60}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col border border-white/12 bg-[var(--bg-dark-elevated)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141920] via-transparent to-transparent" />
                    <span className="font-mono-tech absolute top-4 left-4 bg-[#0c0f12]/85 px-2.5 py-1 text-[11px] text-[var(--accent)]">
                      {service.code}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono-tech text-[11px] tracking-[0.14em] text-neutral-400 uppercase">
                      {service.category}
                    </span>
                    <h3 className="font-display mt-1.5 text-2xl font-bold uppercase text-white transition-colors group-hover:text-[var(--accent)]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-400">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold tracking-[0.14em] text-white uppercase">
                      <span>Technical Specs</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECT PORTFOLIO SHOWCASE */}
      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[var(--accent)]" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                  03 // Selected Portfolio
                </span>
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold uppercase leading-[1.02] text-[var(--ink-primary)]">
                Successfully Completed Projects
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_SECTORS.map((sector) => (
                <button
                  key={sector}
                  type="button"
                  onClick={() => setActiveSector(sector)}
                  className={`px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                    activeSector === sector
                      ? "bg-[#0c0f12] text-white"
                      : "border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[#0c0f12]"
                  }`}
                >
                  {sector}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 60}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden bg-neutral-900"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f12]/95 via-[#0c0f12]/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold uppercase">
                        {project.sector}
                      </span>
                      <span className="font-mono-tech text-[11px] text-neutral-300">
                        {project.code} · {project.year}
                      </span>
                    </div>
                    <h3 className="font-display mt-2.5 text-2xl font-bold uppercase leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-300">{project.location}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 border border-[#0c0f12] px-7 py-3.5 text-xs font-bold tracking-[0.15em] text-[#0c0f12] uppercase transition-colors hover:bg-[#0c0f12] hover:text-white"
            >
              <span>Explore Full Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. 30+ YEARS EXPERIENCE & METHODOLOGY SPLIT */}
      <section className="border-y border-[var(--border-light)] bg-[var(--bg-surface)] py-20 lg:py-28">
        <div className="mistri-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--accent)]" />
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                04 // Execution Methodology
              </span>
            </div>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.35rem)] font-bold uppercase leading-[1.02] text-[var(--ink-primary)]">
              Always Powering Your Business For Over 30 Years
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Our integrated delivery model eliminates handoff friction between geotechnical design,
              structural fabrication, and site commissioning.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  step: "01",
                  icon: Compass,
                  title: "Geotechnical & BIM Coordination",
                  desc: "Subsurface profiling, LOD 400 clash detection, and constructability modeling.",
                },
                {
                  step: "02",
                  icon: HardHat,
                  title: "Self-Performed Heavy Civil",
                  desc: "Company-owned paving, piling, and crane fleets for schedule certainty.",
                },
                {
                  step: "03",
                  icon: Layers,
                  title: "Verified QA/QC Commissioning",
                  desc: "Full NDT weld logs, concrete strength records, and as-built digital handover.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 border-l-2 border-[var(--accent)] pl-5"
                >
                  <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal variant="clip" delayMs={100} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                <Image
                  src={ABOUT_IMAGES.exp01}
                  alt="Industrial steel structure assembly"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden bg-neutral-200">
                <Image
                  src={ABOUT_IMAGES.exp02}
                  alt="Civil engineering quality inspection"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. INDUSTRIAL PRODUCTS */}
      <section className="bg-[var(--bg-subtle)] py-20 lg:py-28">
        <div className="mistri-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[var(--accent)]" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                  05 // Industrial Equipment
                </span>
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.35rem)] font-bold uppercase leading-[1.02] text-[var(--ink-primary)]">
                Field-Grade Industrial Products
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#0c0f12] px-6 py-3 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[var(--accent)]"
            >
              <span>Visit Industrial Store</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.slice(0, 4).map((product, idx) => {
              const isAdded = addedSlug === product.slug;
              return (
                <Reveal key={product.slug} delayMs={idx * 60}>
                  <div className="group flex h-full flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] p-5 transition-shadow hover:shadow-xl">
                    <Link
                      href={`/shop/${product.slug}`}
                      className="relative mb-5 block aspect-square overflow-hidden bg-[var(--bg-canvas)]"
                    >
                      <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[var(--ink-muted)] uppercase">
                      {product.sku} · {product.category}
                    </span>
                    <Link href={`/shop/${product.slug}`}>
                      <h3 className="font-display mt-1 text-xl font-bold uppercase text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-[var(--ink-muted)] line-through">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`mt-5 flex w-full items-center justify-center gap-2 py-3 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                        isAdded
                          ? "bg-emerald-700 text-white"
                          : "bg-[#0c0f12] text-white hover:bg-[var(--accent)]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="relative overflow-hidden bg-[#0c0f12] py-20 text-white lg:py-28">
        <Image
          src={currentTestimonial.background}
          alt=""
          fill
          className="object-cover opacity-20"
        />
        <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="mistri-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--accent)]" />
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                06 // Client Feedback
              </span>
            </div>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.35rem)] font-bold uppercase leading-[1.02]">
              Public Feedback About Mistri
            </h2>
            <p className="mt-4 text-sm text-neutral-400">
              Sample client endorsements representing power, aviation, and heavy logistics partners.
              Replace with verified client testimonials before launch.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveTestimonial(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                  )
                }
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-[#141920]/90 p-8 backdrop-blur-md sm:p-10">
              <Quote className="h-9 w-9 text-[var(--accent)]" />
              <p className="mt-5 text-lg leading-relaxed text-neutral-100 sm:text-xl">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/20">
                  <Image
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-display text-xl font-bold uppercase text-white">
                    {currentTestimonial.author}
                  </div>
                  <div className="text-xs text-neutral-400">
                    {currentTestimonial.role} · {currentTestimonial.sector}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. LATEST JOURNAL ARTICLES */}
      <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="mistri-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[var(--accent)]" />
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
                  07 // Engineering Journal
                </span>
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.35rem)] font-bold uppercase leading-[1.02] text-[var(--ink-primary)]">
                Latest News From Mistri
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 border border-[#0c0f12] px-6 py-3 text-xs font-bold tracking-[0.15em] text-[#0c0f12] uppercase transition-colors hover:bg-[#0c0f12] hover:text-white"
            >
              <span>All Articles</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => (
              <Reveal key={post.slug} delayMs={idx * 70}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="font-mono-tech absolute top-4 left-4 bg-[#0c0f12] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {post.date} · {post.readTime}
                    </div>
                    <h3 className="font-display mt-2.5 text-2xl font-bold uppercase leading-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {post.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm text-[var(--ink-secondary)]">{post.excerpt}</p>
                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[var(--accent)] uppercase">
                      <span>Read Technical Brief</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONSULTATION CTA BAND */}
      <section className="bg-[var(--accent)] py-16 text-white">
        <div className="mistri-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.2em] text-white/85 uppercase">
              Ready For Tender & Pre-Construction
            </span>
            <h2 className="font-display mt-2 text-[clamp(2rem,4vw,3.25rem)] font-bold uppercase leading-none">
              Planning a Major Civil or Industrial Project?
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0c0f12] px-7 py-4 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-white hover:text-[#0c0f12]"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center border border-white/40 px-7 py-4 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-white/10"
            >
              Read Technical FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
