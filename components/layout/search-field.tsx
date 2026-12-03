"use client";

import { suggestProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

export function SearchField({ autoFocus = false, onNavigate }: { autoFocus?: boolean; onNavigate?: () => void }) {
  const router = useRouter();
  const listId = useId();
  const inputId = useId();
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const results = suggestProducts(term);
  const trimmed = term.trim();

  function goToShop() {
    const query = trimmed ? `/shop?q=${encodeURIComponent(trimmed)}&sort=relevance` : "/shop";
    router.push(query);
    setOpen(false);
    onNavigate?.();
  }

  function goToProduct(slug: string) {
    router.push(`/products/${slug}`);
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        Search the catalog
      </label>
      <div className="flex h-12 items-center rounded-lg border border-line bg-white pl-1">
        <Search className="ml-3 h-4 w-4 text-muted" aria-hidden="true" />
        <input
          id={inputId}
          role="combobox"
          aria-expanded={open && trimmed.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          className="h-full w-full bg-transparent px-3 text-sm outline-none"
          placeholder="Search phones, laptops, audio"
          value={term}
          autoFocus={autoFocus}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onChange={(event) => {
            setTerm(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setOpen(true);
              setActive((current) => Math.min(current + 1, results.length - 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((current) => Math.max(current - 1, -1));
            } else if (event.key === "Escape") {
              setOpen(false);
            } else if (event.key === "Enter") {
              event.preventDefault();
              const selected = results[active];
              if (selected) goToProduct(selected.slug);
              else goToShop();
            }
          }}
        />
        <button type="button" className="mr-1 h-9 rounded-md bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong" onClick={goToShop}>
          Search
        </button>
      </div>
      {open && trimmed ? (
        <ul id={listId} role="listbox" className="absolute z-30 mt-1 max-h-80 w-full overflow-auto border border-line bg-white shadow-sm">
          {results.length === 0 ? (
            <li className="px-3 py-3 text-sm text-muted">No devices match “{trimmed}”.</li>
          ) : (
            results.map((product, index) => (
              <li key={product.id} id={`${listId}-${index}`} role="option" aria-selected={index === active}>
                <button
                  type="button"
                  className={`flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-mist ${index === active ? "bg-mist" : ""}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => goToProduct(product.slug)}
                >
                  <span className="relative h-12 w-10 shrink-0 bg-mist">
                    {product.images[0] ? (
                      <Image src={product.images[0].src} alt="" fill className="object-cover" sizes="40px" />
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-ink">{product.name}</span>
                    <span className="block text-xs text-muted">{formatMoney(product.price)}</span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
