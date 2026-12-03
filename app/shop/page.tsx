import { CatalogResults } from "@/components/products/catalog-results";
import { CatalogSkeleton } from "@/components/products/catalog-skeleton";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop Marketplace phones, computers, tablets, audio, wearables, and accessories.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CatalogResults searchParams={searchParams} />
    </Suspense>
  );
}
