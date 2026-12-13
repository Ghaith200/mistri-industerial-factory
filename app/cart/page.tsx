"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { useCart } from "@/app/components/CartContext";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const shipping = items.length > 0 ? 45 : 0;
  const total = subtotal + shipping;

  return (
    <>
      <PageBanner
        code="STORE // CART"
        title="Equipment Order Cart"
        subtitle="Review your selected industrial equipment, adjust quantities, and proceed to procurement checkout."
        breadcrumbs={[
          { label: "Shop", href: "/shop" },
          { label: "Cart" },
        ]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container">
          {items.length === 0 ? (
            <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-12 text-center">
              <ShoppingBag className="mx-auto h-12 w-12 text-[var(--ink-muted)]" />
              <h2 className="font-display mt-4 text-3xl font-bold uppercase">Your Cart is Empty</h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Browse our industrial tools, surveying instruments, and safety equipment.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 bg-[var(--accent)] px-7 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
              >
                <span>Browse Equipment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                {items.map((item) => (
                  <div
                    key={item.slug}
                    className="flex flex-col gap-4 border border-[var(--border-light)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-[var(--bg-canvas)]">
                        <Image
                          src={item.imageSrc}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                          {item.sku}
                        </span>
                        <Link href={`/shop/${item.slug}`}>
                          <h3 className="font-display text-xl font-bold uppercase hover:text-[var(--accent)]">
                            {item.name}
                          </h3>
                        </Link>
                        <div className="text-sm font-semibold text-[var(--ink-secondary)]">
                          ${item.price.toLocaleString()} each
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <div className="inline-flex items-center border border-[var(--border-light)]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                          className="flex h-9 w-9 items-center justify-center hover:bg-[var(--bg-subtle)]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-tech w-9 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                          className="flex h-9 w-9 items-center justify-center hover:bg-[var(--bg-subtle)]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="font-display w-24 text-right text-2xl font-bold">
                        ${(item.price * item.quantity).toLocaleString()}
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.slug)}
                        className="text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="lg:col-span-4">
                <div className="border border-[var(--border-light)] bg-[var(--bg-surface)] p-7">
                  <h2 className="font-display text-2xl font-bold uppercase">Order Summary</h2>
                  <dl className="mt-5 space-y-3 border-t border-[var(--border-light)] pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[var(--ink-muted)]">Subtotal</dt>
                      <dd className="font-semibold">${subtotal.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--ink-muted)]">Freight & Handling</dt>
                      <dd className="font-semibold">${shipping.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between border-t border-[var(--border-light)] pt-3 text-base font-bold">
                      <dt>Total</dt>
                      <dd className="font-display text-2xl">${total.toLocaleString()}</dd>
                    </div>
                  </dl>
                  <Link
                    href="/checkout"
                    className="mt-6 flex w-full items-center justify-center gap-2 bg-[var(--accent)] py-4 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
