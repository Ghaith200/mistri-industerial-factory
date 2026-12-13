"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { FAQ_IMAGE, FAQS } from "@/app/lib/mistri-data";

export default function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      <PageBanner
        code="FAQ // TECHNICAL"
        title="Frequently Asked Questions"
        subtitle="Answers regarding EPC delivery, tolerances, ISO safety compliance, and equipment procurement."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-[var(--border-light)] bg-[var(--bg-surface)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <div>
                      <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase">
                        {item.category}
                      </span>
                      <span className="font-display mt-1 block text-xl font-bold uppercase text-[var(--ink-primary)]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-light)] px-6 py-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
              <Image src={FAQ_IMAGE} alt="Mistri field engineering" fill className="object-cover" />
            </div>
            <div className="bg-[#0c0f12] p-8 text-white">
              <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                Direct Engineering Desk
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold uppercase">
                Have a Site-Specific Question?
              </h2>
              <p className="mt-2 text-sm text-neutral-400">
                Our estimators and structural leads can review your project brief directly.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
              >
                <span>Contact Engineering</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
