"use client";

import { AccountNav } from "@/components/account/account-nav";
import { ProductCard } from "@/components/products/product-card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { getProduct } from "@/lib/catalog";
import { useHydrated, useStore } from "@/lib/store";

export function WishlistView() {
  const hydrated = useHydrated();
  const slugs = useStore((state) => state.wishlist);
  const items = slugs.map((slug) => getProduct(slug)).filter((product) => product !== undefined);

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-medium tracking-tight">Wishlist</h1>
      <p className="mt-3 text-sm text-muted">Saved on this device.</p>
      <div className="mt-8">
        <AccountNav />
      </div>
      {!hydrated ? (
        <div className="h-40 bg-mist" />
      ) : items.length === 0 ? (
        <EmptyState title="No saved devices" body="Use the heart on a product to keep it here." action={{ href: "/shop", label: "Browse the shop" }} />
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </Container>
  );
}
