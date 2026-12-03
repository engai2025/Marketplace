import { Filters } from "@/components/products/filters";
import { ProductCard } from "@/components/products/product-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SortSelect } from "@/components/products/sort-select";
import { catalogHref, facetsFor, getCategory, isCategorySlug, parseCatalogQuery, queryCatalog } from "@/lib/catalog";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function CatalogResults({
  searchParams,
  category,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  category?: string;
}) {
  if (category && !isCategorySlug(category)) notFound();
  const params = await searchParams;
  const query = parseCatalogQuery(params, category);
  const categoryInfo = query.category ? getCategory(query.category) : undefined;
  if (category && !categoryInfo) notFound();
  const facets = facetsFor(query.category);
  const result = queryCatalog(query);
  const title = categoryInfo?.name ?? "Shop";
  const description = categoryInfo?.description ?? "Phones, computers, tablets, audio, wearables, and accessories.";

  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs
        items={
          categoryInfo
            ? [
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop" },
                { label: categoryInfo.name },
              ]
            : [
                { href: "/", label: "Home" },
                { label: "Shop" },
              ]
        }
      />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <Filters query={query} facets={facets} total={result.total} />
        </aside>
        <div>
          <div className="mb-6 hidden items-center justify-between gap-4 lg:flex">
            <p className="text-sm text-muted" aria-live="polite">
              {result.total} {result.total === 1 ? "device" : "devices"}
            </p>
            <SortSelect query={query} />
          </div>
          <div className="mb-6 lg:hidden">
            <SortSelect query={query} />
          </div>
          {result.total === 0 ? (
            <EmptyState
              title="No devices match these filters"
              body="Clear the filters to see the collection again."
              action={{ href: query.category ? `/shop/${query.category}` : "/shop", label: "Reset filters" }}
            />
          ) : result.items.length === 0 ? (
            <EmptyState
              title="Nothing else on this page"
              body="Go back to the first page of results."
              action={{ href: catalogHref({ ...query, page: 1 }), label: "First page" }}
            />
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
              {result.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          {result.pages > 1 && result.items.length > 0 ? (
            <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center gap-2">
              {Array.from({ length: result.pages }, (_, index) => {
                const page = index + 1;
                const href = catalogHref({ ...query, page });
                const current = page === result.page;
                return (
                  <Link
                    key={page}
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={`grid h-10 w-10 place-items-center border text-sm ${current ? "border-ink bg-ink text-white" : "border-line hover:bg-mist"}`}
                  >
                    <span className="sr-only">Page </span>
                    {page}
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </div>
      </div>
    </Container>
  );
}

