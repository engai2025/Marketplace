import { categories, products } from "@/lib/catalog";
import { site } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/shop", "/about", "/shipping", "/returns", "/privacy", "/terms", "/contact"].map((path) => ({
    url: `${site.url}${path || "/"}`,
    lastModified: "2026-12-03",
  }));
  const categoryRoutes = categories.map((category) => ({
    url: `${site.url}/shop/${category.slug}`,
    lastModified: "2026-12-03",
  }));
  const productRoutes = products.map((product) => ({
    url: `${site.url}/products/${product.slug}`,
    lastModified: product.createdAt,
  }));
  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
