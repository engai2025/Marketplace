"use client";

import { catalogHref } from "@/lib/catalog";
import type { CatalogQuery, SortKey } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useId } from "react";

const sorts: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "relevance", label: "Relevance" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

export function SortSelect({ query }: { query: CatalogQuery }) {
  const router = useRouter();
  const id = useId();
  return (
    <label className="flex items-center gap-2 text-sm" htmlFor={id}>
      <span className="text-muted">Sort</span>
      <select
        id={id}
        className="h-10 border border-line bg-white px-2 text-sm"
        value={query.sort}
        onChange={(event) => {
          router.push(catalogHref({ ...query, sort: event.target.value as SortKey, page: 1 }));
        }}
      >
        {sorts.map((sort) => (
          <option key={sort.value} value={sort.value}>
            {sort.label}
          </option>
        ))}
      </select>
    </label>
  );
}
