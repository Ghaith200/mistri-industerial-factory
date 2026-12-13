"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { BRAND } from "@/app/lib/seo";
import { SERVICES } from "@/app/lib/mistri-data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: SERVICES[0].title,
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and project scope details.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner
        code="CONTACT // CONSULTATION"
        title="Request Engineering Consultation"
        subtitle="Connect with our pre-construction, tender estimating, and civil engineering teams."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-7">
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
                Headquarters & Desk
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold uppercase">
                Direct Channels
              </h2>
              <div className="mt-6 space-y-5 text-sm text-[var(--ink-secondary)]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-bold text-[var(--ink-primary)]">Corporate Office</div>
                    <div>{BRAND.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-bold text-[var(--ink-primary)]">Estimating Desk</div>
                    <a href={`tel:${BRAND.phone.replace(/\s+/g, "")}`} className="hover:text-[var(--accent)]">
                      {BRAND.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-bold text-[var(--ink-primary)]">Tenders & RFPs</div>
                    <a href={`mailto:${BRAND.email}`} className="hover:text-[var(--accent)]">
                      {BRAND.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-bold text-[var(--ink-primary)]">Operating Hours</div>
                    <div>{BRAND.hours}</div>
                  </div>
                </div>
              </div>
              <p className="font-mono-tech mt-6 border-t border-[var(--border-light)] pt-4 text-[11px] text-[var(--ink-muted)]">
                Demo contact information — replace with verified corporate details.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-8 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h2 className="font-display mt-4 text-3xl font-bold uppercase">
                    Consultation Request Received
                  </h2>
                  <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                    Thank you, {form.name}. Your inquiry regarding{" "}
                    <strong>{form.service}</strong> has been logged for review.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ ...form, message: "" });
                    }}
                    className="mt-6 bg-[#0c0f12] px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase hover:bg-[var(--accent)]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-3xl font-bold uppercase">
                    Project Scope & Tender Form
                  </h2>
                  {error && (
                    <div className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                      Full Name *
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                      Company / Agency
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                      Email Address *
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                      Phone Number
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                    Engineering Discipline
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                    Project Scope, Location & Target Timeline *
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full bg-[var(--accent)] py-4 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
