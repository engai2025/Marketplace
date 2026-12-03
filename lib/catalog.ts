import { categories, products } from "@/data/catalog";
import type { Availability, CatalogQuery, CategorySlug, Product, SortKey } from "@/lib/types";
import { categorySlugs } from "@/lib/types";

export { categories, products };
export { imagery } from "@/data/catalog";

export const pageSize = 8;

const sortKeys: SortKey[] = ["featured", "relevance", "newest", "price-asc", "price-desc"];
const availabilityKeys: Availability[] = ["all", "in", "out"];

export function isCategorySlug(value: string | undefined): value is CategorySlug {
  return categorySlugs.some((slug) => slug === value);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getVariant(variantId: string) {
  for (const product of products) {
    const variant = product.variants.find((item) => item.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}

export function categoryName(slug: CategorySlug) {
  return getCategory(slug)?.name ?? slug;
}

export function productInStock(product: Product) {
  return product.variants.some((variant) => variant.stock > 0);
}

export function shownColor(product: Product) {
  return product.colors[0]?.name ?? "the photographed color";
}

function firstString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function dollars(value: string | undefined) {
  if (!value) return undefined;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return undefined;
  return Math.round(number);
}

function list(value: string | undefined) {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseCatalogQuery(
  searchParams: Record<string, string | string[] | undefined>,
  categoryFromPath?: string,
): CatalogQuery {
  const categoryValue = categoryFromPath ?? firstString(searchParams.category);
  const sortValue = firstString(searchParams.sort);
  const availabilityValue = firstString(searchParams.availability);
  const pageValue = Number(firstString(searchParams.page) ?? "1");
  let min = dollars(firstString(searchParams.min));
  let max = dollars(firstString(searchParams.max));
  if (min !== undefined && max !== undefined && min > max) {
    const swap = min;
    min = max;
    max = swap;
  }

  return {
    q: firstString(searchParams.q)?.trim() || undefined,
    category: isCategorySlug(categoryValue) ? categoryValue : undefined,
    colors: list(firstString(searchParams.color)),
    sizes: list(firstString(searchParams.size)),
    min,
    max,
    availability: availabilityKeys.includes(availabilityValue as Availability)
      ? (availabilityValue as Availability)
      : "all",
    sort: sortKeys.includes(sortValue as SortKey) ? (sortValue as SortKey) : "featured",
    page: Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1,
  };
}

export function catalogHref(query: CatalogQuery) {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.colors.length) params.set("color", query.colors.join(","));
  if (query.sizes.length) params.set("size", query.sizes.join(","));
  if (query.min !== undefined) params.set("min", String(query.min));
  if (query.max !== undefined) params.set("max", String(query.max));
  if (query.availability !== "all") params.set("availability", query.availability);
  if (query.sort !== "featured") params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));
  const path = query.category ? `/shop/${query.category}` : "/shop";
  const search = params.toString();
  return search ? `${path}?${search}` : path;
}

function relevance(product: Product, query: string) {
  const name = product.name.toLowerCase();
  if (!query) return 4;
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  if (name.includes(query)) return 2;
  if (categoryName(product.category).toLowerCase().includes(query)) return 3;
  return 4;
}

function matches(product: Product, query: CatalogQuery) {
  if (query.category && product.category !== query.category) return false;
  if (query.q) {
    const needle = query.q.toLowerCase();
    const haystack = `${product.name} ${product.description} ${categoryName(product.category)}`.toLowerCase();
    if (!haystack.includes(needle)) return false;
  }
  if (query.min !== undefined && product.price < query.min * 100) return false;
  if (query.max !== undefined && product.price > query.max * 100) return false;

  if (query.availability === "out") {
    return product.variants.every((variant) => variant.stock <= 0);
  }

  return product.variants.some((variant) => {
    if (query.colors.length && !query.colors.includes(variant.color)) return false;
    if (query.sizes.length && !query.sizes.includes(variant.size)) return false;
    if (query.availability === "in" && variant.stock <= 0) return false;
    return true;
  });
}

function sortProducts(list: Product[], query: CatalogQuery) {
  const needle = query.q?.toLowerCase() ?? "";
  return [...list].sort((a, b) => {
    if (query.sort === "newest") return b.createdAt.localeCompare(a.createdAt) || a.name.localeCompare(b.name);
    if (query.sort === "price-asc") return a.price - b.price || a.name.localeCompare(b.name);
    if (query.sort === "price-desc") return b.price - a.price || a.name.localeCompare(b.name);
    if (query.sort === "relevance") return relevance(a, needle) - relevance(b, needle) || a.name.localeCompare(b.name);
    const score = (product: Product) => Number(product.featured) * 2 + Number(product.isBestSeller);
    return score(b) - score(a) || a.name.localeCompare(b.name);
  });
}

export function queryCatalog(query: CatalogQuery) {
  const filtered = sortProducts(products.filter((product) => matches(product, query)), query);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = query.page;
  const start = (page - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    pages,
    page,
  };
}

export function facetsFor(category?: CategorySlug) {
  const source = category ? products.filter((product) => product.category === category) : products;
  const colors = [...new Set(source.flatMap((product) => product.colors.map((color) => color.name)))].sort();
  const sizeOrder = ["128 GB", "256 GB", "512 GB", "1 TB", "16 GB / 512 GB", "32 GB / 1 TB", "Standard", "42 mm", "46 mm", "One size"];
  const sizeSet = new Set(source.flatMap((product) => product.sizes));
  const ordered = sizeOrder.filter((size) => sizeSet.has(size));
  const sizes = [...ordered, ...[...sizeSet].filter((size) => !ordered.includes(size))];
  const prices = source.map((product) => product.price);
  return {
    colors,
    sizes,
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  };
}

export function suggestProducts(term: string, limit = 6) {
  const query = term.trim().toLowerCase();
  if (query.length < 1) return [];
  return [...products]
    .filter((product) => {
      const haystack = `${product.name} ${categoryName(product.category)} ${product.description}`.toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => relevance(a, query) - relevance(b, query))
    .slice(0, limit);
}

export function relatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter((item) => item.category === product.category && item.slug !== product.slug);
  const others = products.filter((item) => item.slug !== product.slug && item.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export const featuredProducts = products.filter((product) => product.featured);
export const bestSellers = products.filter((product) => product.isBestSeller);
export const newArrivals = [...products].filter((product) => product.isNew).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
