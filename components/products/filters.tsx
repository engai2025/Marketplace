"use client";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { inputClass } from "@/components/ui/field";
import { catalogHref, categories, type facetsFor } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import type { CatalogQuery } from "@/lib/types";
import { SlidersHorizontal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Facets = ReturnType<typeof facetsFor>;

export function Filters({ query, facets, total }: { query: CatalogQuery; facets: Facets; total: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex items-center justify-between gap-3 lg:hidden">
        <p className="text-sm text-muted">{total} {total === 1 ? "device" : "devices"}</p>
        <Button variant="secondary" className="h-10" onClick={() => setOpen(true)}>
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
        </Button>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Filters" align="start">
        <FilterFields query={query} facets={facets} onNavigate={() => setOpen(false)} />
      </Dialog>
      <div className="hidden lg:block">
        <FilterFields query={query} facets={facets} />
      </div>
    </>
  );
}

function FilterFields({ query, facets, onNavigate }: { query: CatalogQuery; facets: Facets; onNavigate?: () => void }) {
  const router = useRouter();

  function push(next: CatalogQuery) {
    router.push(catalogHref(next));
    onNavigate?.();
  }

  function toggle(list: string[], value: string) {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }

  const chips = [
    ...query.colors.map((color) => ({ label: color, clear: { colors: query.colors.filter((item) => item !== color) } })),
    ...query.sizes.map((size) => ({ label: size, clear: { sizes: query.sizes.filter((item) => item !== size) } })),
    ...(query.availability !== "all" ? [{ label: query.availability === "in" ? "In stock" : "Sold out", clear: { availability: "all" as const } }] : []),
    ...(query.min !== undefined || query.max !== undefined
      ? [{ label: `$${query.min ?? 0}–$${query.max ?? "up"}`, clear: { min: undefined, max: undefined } }]
      : []),
    ...(query.q ? [{ label: `Search: ${query.q}`, clear: { q: undefined } }] : []),
  ];

  return (
    <div className="space-y-6">
      {chips.length > 0 ? (
        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Active filters</p>
            <button type="button" className="text-sm text-accent hover:underline" onClick={() => push({ ...query, colors: [], sizes: [], min: undefined, max: undefined, availability: "all", q: undefined, page: 1 })}>
              Clear all
            </button>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li key={chip.label}>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 border border-line px-2 py-1 text-xs"
                  onClick={() => push({ ...query, ...chip.clear, page: 1 })}
                >
                  {chip.label}
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span className="sr-only">Remove {chip.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <fieldset>
        <legend className="text-sm font-medium">Category</legend>
        <div className="mt-2 space-y-1">
          <FilterButton pressed={!query.category} onClick={() => push({ ...query, category: undefined, colors: [], sizes: [], page: 1 })}>
            All devices
          </FilterButton>
          {categories.map((category) => (
            <FilterButton
              key={category.slug}
              pressed={query.category === category.slug}
              onClick={() => push({ ...query, category: category.slug, colors: [], sizes: [], page: 1 })}
            >
              {category.name}
            </FilterButton>
          ))}
        </div>
      </fieldset>

      {facets.colors.length > 0 ? (
        <fieldset>
          <legend className="text-sm font-medium">Color</legend>
          <div className="mt-2 space-y-1">
            {facets.colors.map((color) => (
              <label key={color} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={query.colors.includes(color)}
                  onChange={() => push({ ...query, colors: toggle(query.colors, color), page: 1 })}
                />
                {color}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      {facets.sizes.length > 0 ? (
        <fieldset>
          <legend className="text-sm font-medium">Configuration</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {facets.sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={query.sizes.includes(size)}
                className={cn("h-9 border px-2 text-xs", query.sizes.includes(size) ? "border-ink bg-ink text-white" : "border-line")}
                onClick={() => push({ ...query, sizes: toggle(query.sizes, size), page: 1 })}
              >
                {size}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      <PriceFilter
        key={`${query.min ?? ""}-${query.max ?? ""}`}
        min={query.min}
        max={query.max}
        onApply={(nextMin, nextMax) => push({ ...query, min: nextMin, max: nextMax, page: 1 })}
      />

      <fieldset>
        <legend className="text-sm font-medium">Availability</legend>
        <div className="mt-2 space-y-1">
          {(
            [
              ["all", "All"],
              ["in", "In stock"],
              ["out", "Sold out"],
            ] as const
          ).map(([value, label]) => (
            <FilterButton key={value} pressed={query.availability === value} onClick={() => push({ ...query, availability: value, page: 1 })}>
              {label}
            </FilterButton>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function parseDollars(value: string) {
  if (value.trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function PriceFilter({
  min,
  max,
  onApply,
}: {
  min?: number;
  max?: number;
  onApply: (min: number | undefined, max: number | undefined) => void;
}) {
  const [minValue, setMinValue] = useState(min?.toString() ?? "");
  const [maxValue, setMaxValue] = useState(max?.toString() ?? "");

  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        onApply(parseDollars(minValue), parseDollars(maxValue));
      }}
    >
      <p className="text-sm font-medium">Price</p>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-muted">
          Min
          <input className={inputClass} inputMode="numeric" value={minValue} onChange={(event) => setMinValue(event.target.value)} />
        </label>
        <label className="text-xs text-muted">
          Max
          <input className={inputClass} inputMode="numeric" value={maxValue} onChange={(event) => setMaxValue(event.target.value)} />
        </label>
      </div>
      <Button type="submit" variant="secondary" className="h-10 w-full">
        Apply price
      </Button>
    </form>
  );
}

function FilterButton({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className={cn("block w-full px-1 py-1.5 text-left text-sm", pressed ? "font-medium text-accent" : "text-ink")}>
      {children}
    </button>
  );
}
