"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { useCart } from "@/app/components/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"po" | "card">("po");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    company: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  const shipping = items.length > 0 ? 45 : 0;
  const total = subtotal + shipping;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.address.trim()) {
      setError("Please complete all required billing and delivery fields.");
      return;
    }
    setError(null);
    clearCart();
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner
        code="STORE // CHECKOUT"
        title="Procurement Checkout"
        subtitle="Complete your equipment order or corporate purchase request."
        breadcrumbs={[
          { label: "Shop", href: "/shop" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container">
          {submitted ? (
            <div className="mx-auto max-w-xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="font-display mt-4 text-3xl font-bold uppercase">
                Order Request Confirmed
              </h2>
              <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                Thank you, {form.fullName}. Your demo equipment order has been recorded and a
                confirmation summary has been prepared for {form.email}.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex bg-[#0c0f12] px-7 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent)]"
              >
                Return to Store
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 border border-[var(--border-light)] bg-[var(--bg-surface)] p-8 lg:col-span-8">
                <h2 className="font-display text-2xl font-bold uppercase">
                  Billing & Site Delivery Details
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
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                    />
                  </label>
                  <label className="block text-xs font-bold tracking-[0.12em] uppercase">
                    Company / Organization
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
                  Site / Warehouse Delivery Address *
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="mt-2 w-full border border-[var(--border-light)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-normal"
                  />
                </label>

                <div className="pt-4">
                  <span className="block text-xs font-bold tracking-[0.12em] uppercase">
                    Payment Method
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("po")}
                      className={`border p-4 text-left text-sm font-semibold ${
                        paymentMethod === "po"
                          ? "border-[var(--accent)] bg-[var(--bg-canvas)]"
                          : "border-[var(--border-light)]"
                      }`}
                    >
                      Corporate Purchase Order (Net 30)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`border p-4 text-left text-sm font-semibold ${
                        paymentMethod === "card"
                          ? "border-[var(--accent)] bg-[var(--bg-canvas)]"
                          : "border-[var(--border-light)]"
                      }`}
                    >
                      Commercial Card / Wire Transfer
                    </button>
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-7">
                  <h2 className="font-display text-2xl font-bold uppercase">Your Order</h2>
                  <ul className="mt-4 divide-y divide-[var(--border-light)] text-sm">
                    {items.length === 0 ? (
                      <li className="py-3 text-[var(--ink-muted)]">No items in cart.</li>
                    ) : (
                      items.map((item) => (
                        <li key={item.slug} className="flex justify-between py-3">
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-semibold">
                            ${(item.price * item.quantity).toLocaleString()}
                          </span>
                        </li>
                      ))
                    )}
                  </ul>

                  <dl className="mt-4 space-y-2 border-t border-[var(--border-light)] pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[var(--ink-muted)]">Subtotal</dt>
                      <dd className="font-semibold">${subtotal.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--ink-muted)]">Freight</dt>
                      <dd className="font-semibold">${shipping.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between border-t border-[var(--border-light)] pt-3 font-bold">
                      <dt>Total</dt>
                      <dd className="font-display text-2xl">${total.toLocaleString()}</dd>
                    </div>
                  </dl>

                  <button
                    type="submit"
                    className="mt-6 w-full bg-[var(--accent)] py-4 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
                  >
                    Place Equipment Order
                  </button>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
