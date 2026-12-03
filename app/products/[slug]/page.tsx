import { Gallery } from "@/components/products/gallery";
import { ProductCard } from "@/components/products/product-card";
import { PurchasePanel } from "@/components/products/purchase-panel";
import { RecentlyViewed } from "@/components/products/recently-viewed";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { categoryName, getProduct, productInStock, products, relatedProducts, shownColor } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { FREE_SHIPPING_CENTS } from "@/lib/pricing";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Device" };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0].src, alt: product.images[0].alt }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = relatedProducts(product);
  const availability = productInStock(product) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => image.src),
    sku: product.variants[0]?.sku,
    brand: { "@type": "Brand", name: "Marketplace" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.price / 100).toFixed(2),
      availability,
      url: `${site.url}/products/${product.slug}`,
    },
  };

  return (
    <Container className="py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/shop", label: "Products" },
          { href: `/shop/${product.category}`, label: categoryName(product.category) },
          { label: product.name },
        ]}
      />
      <nav aria-label="On this product" className="mt-6 flex flex-wrap gap-1 border-y border-line py-1">
        {[
          ["#overview", "Overview"],
          ["#description", "Description"],
          ["#specifications", "Specifications"],
          ["#related", "Related"],
        ].map(([href, label]) => (
          <a key={href} href={href} className="inline-flex h-11 shrink-0 items-center px-3 text-sm font-medium text-ink hover:text-accent">
            {label}
          </a>
        ))}
      </nav>
      <div id="overview" className="mt-8 grid scroll-mt-36 gap-10 lg:grid-cols-2">
        <Gallery images={product.images} name={product.name} />
        <div>
          <PurchasePanel product={product} />
          <p className="mt-4 text-xs text-muted">Photograph shows the {shownColor(product).toLowerCase()} color.</p>
          <div className="mt-8 space-y-3 border-t border-line pt-6 text-sm leading-6 text-muted">
            <p>Standard shipping is complimentary over {formatMoney(FREE_SHIPPING_CENTS)}. Express is a flat demo rate chosen at checkout.</p>
            <p>Unopened devices can be returned within 30 days under the stated policy. This demo does not process returns.</p>
            <p>
              <Link href="/shipping" className="text-ink underline-offset-4 hover:underline">
                Shipping
              </Link>
              {" · "}
              <Link href="/returns" className="text-ink underline-offset-4 hover:underline">
                Returns
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <section id="description" className="scroll-mt-36">
          <h2 className="text-xl font-medium">Description</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{product.details}</p>
          <p className="mt-3 text-sm leading-6 text-muted">{product.materials}</p>
          <p className="mt-3 text-sm leading-6 text-muted">Care: {product.care}</p>
        </section>
        <section id="specifications" className="scroll-mt-36">
          <h2 className="text-xl font-medium">Specifications</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-muted">{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <section id="related" className="mt-16 scroll-mt-36">
        <h2 className="text-2xl font-medium tracking-tight">Related devices</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
      <RecentlyViewed products={products} current={product.slug} />
    </Container>
  );
}
