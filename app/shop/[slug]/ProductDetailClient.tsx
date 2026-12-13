"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/app/components/CartContext";
import type { ProductItem } from "@/app/lib/mistri-data";

export function ProductDetailClient({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border-light)] bg-[var(--bg-surface)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech bg-[#0c0f12] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]">
            {product.sku}
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-muted)] uppercase">
            {product.category}
          </span>
        </div>

        <h2 className="font-display mt-3 text-4xl font-bold uppercase text-[var(--ink-primary)]">
          {product.name}
        </h2>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4 fill-amber-500" />
            <span className="text-sm font-bold text-[var(--ink-primary)]">{product.rating}</span>
          </div>
          <span className="text-xs text-[var(--ink-muted)]">
            ({product.reviewsCount} verified field reviews)
          </span>
        </div>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-display text-4xl font-bold text-[var(--ink-primary)]">
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-[var(--ink-muted)] line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
          {product.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center border border-[var(--border-light)] bg-[var(--bg-surface)]">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-12 w-12 items-center justify-center hover:bg-[var(--bg-subtle)]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="font-mono-tech w-12 text-center text-sm font-bold">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-12 w-12 items-center justify-center hover:bg-[var(--bg-subtle)]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAdd}
            className={`inline-flex flex-1 items-center justify-center gap-2 px-7 py-4 text-xs font-bold tracking-[0.15em] uppercase transition-colors ${
              !product.inStock
                ? "cursor-not-allowed bg-neutral-200 text-neutral-500"
                : added
                ? "bg-emerald-700 text-white"
                : "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>{product.inStock ? "Add to Cart" : "Currently Out of Stock"}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-10 border-t border-[var(--border-light)] pt-6">
          <h3 className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[var(--ink-primary)] uppercase">
            Technical Specifications
          </h3>
          <dl className="mt-4 divide-y divide-[var(--border-light)] border border-[var(--border-light)] bg-[var(--bg-surface)]">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex justify-between px-4 py-3 text-sm">
                <dt className="text-[var(--ink-muted)]">{spec.label}</dt>
                <dd className="font-semibold text-[var(--ink-primary)]">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Store</span>
          </Link>
          <Link
            href="/cart"
            className="text-xs font-bold tracking-[0.14em] text-[var(--accent)] uppercase underline"
          >
            View Cart & Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
