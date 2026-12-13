import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/app/components/PageBanner";
import { PRODUCTS } from "@/app/lib/mistri-data";
import { ProductDetailClient } from "./ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.shortDesc,
  };
}

export default async function ShopDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <>
      <PageBanner
        code={`${product.sku} // ${product.category}`}
        title={product.name}
        subtitle={product.shortDesc}
        breadcrumbs={[
          { label: "Shop", href: "/shop" },
          { label: product.name },
        ]}
      />
      <section className="bg-[var(--bg-canvas)] py-20 lg:py-24">
        <div className="mistri-container">
          <ProductDetailClient product={product} />
        </div>
      </section>
    </>
  );
}
