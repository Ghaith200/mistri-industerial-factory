"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ShoppingBag, Star } from "lucide-react";
import { PageBanner } from "@/app/components/PageBanner";
import { useCart } from "@/app/components/CartContext";
import { PRODUCTS } from "@/app/lib/mistri-data";

const CATEGORIES = ["All", "Power Tools", "Surveying", "Heavy Machinery", "Safety"] as const;

export default function ShopPage() {
  const { addItem } = useCart();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const filtered = PRODUCTS.filter((p) => category === "All" || p.category === category).sort(
    (a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    },
  );

  const handleAdd = (product: (typeof PRODUCTS)[number]) => {
    addItem(product, 1);
    setAddedSlug(product.slug);
    window.setTimeout(() => {
      setAddedSlug((curr) => (curr === product.slug ? null : curr));
    }, 1500);
  };

  return (
    <>
      <PageBanner
        code="STORE // EQUIPMENT"
        title="Industrial Equipment & Tools"
        subtitle="Field-tested rotary hammers, laser surveying stations, hydraulic torque kits, and certified safety gear."
        breadcrumbs={[{ label: "Shop" }]}
      />

      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-light)] pb-6 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                    category === cat
                      ? "bg-[#0c0f12] text-white"
                      : "border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[#0c0f12]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="shop-sort" className="font-mono-tech text-xs text-[var(--ink-muted)] uppercase">
                Sort:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const isAdded = addedSlug === product.slug;
              return (
                <div
                  key={product.slug}
                  className="group flex flex-col border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 transition-shadow hover:shadow-xl"
                >
                  <Link
                    href={`/shop/${product.slug}`}
                    className="relative mb-5 block aspect-[4/3] overflow-hidden bg-[var(--bg-canvas)]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {!product.inStock && (
                      <span className="font-mono-tech absolute top-3 right-3 bg-[#0c0f12] px-2.5 py-1 text-[10px] font-bold text-amber-400 uppercase">
                        Backorder
                      </span>
                    )}
                  </Link>

                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] uppercase">
                      {product.sku} · {product.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)]">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <Link href={`/shop/${product.slug}`}>
                    <h2 className="font-display mt-2 text-2xl font-bold uppercase text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="mt-2 flex-1 text-sm text-[var(--ink-secondary)]">
                    {product.shortDesc}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-light)] pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-[var(--ink-muted)] line-through">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                        !product.inStock
                          ? "cursor-not-allowed bg-neutral-200 text-neutral-500"
                          : isAdded
                          ? "bg-emerald-700 text-white"
                          : "bg-[#0c0f12] text-white hover:bg-[var(--accent)]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>{product.inStock ? "Add to Cart" : "Out of Stock"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
