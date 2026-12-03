import { CatalogResults } from "@/components/products/catalog-results";
import { CatalogSkeleton } from "@/components/products/catalog-skeleton";
import { categories, getCategory, isCategorySlug } from "@/lib/catalog";
import type { Metadata } from "next";
import { Suspense } from "react";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const match = isCategorySlug(category) ? getCategory(category) : undefined;
  if (!match) return { title: "Shop" };
  return {
    title: match.name,
    description: match.description,
    alternates: { canonical: `/shop/${match.slug}` },
    openGraph: { title: match.name, description: match.description },
  };
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CategoryResults params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryResults({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category } = await params;
  return <CatalogResults searchParams={searchParams} category={category} />;
}
