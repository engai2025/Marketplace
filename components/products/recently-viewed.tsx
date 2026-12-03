"use client";

import { ProductCard } from "@/components/products/product-card";
import { useHydrated, useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useEffect } from "react";

export function RecentlyViewed({ products, current }: { products: Product[]; current: string }) {
  const addRecent = useStore((state) => state.addRecent);
  const recent = useStore((state) => state.recent);
  const hydrated = useHydrated();

  useEffect(() => {
    addRecent(current);
  }, [addRecent, current]);

  if (!hydrated) return null;
  const items = recent
    .filter((slug) => slug !== current)
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product))
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="mt-16 border-t border-line pt-12">
      <h2 className="text-2xl font-medium tracking-tight">Recently viewed</h2>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
