"use client";

import { Price } from "@/components/products/price";
import { QuickView } from "@/components/products/quick-view";
import { WishlistButton } from "@/components/products/wishlist-button";
import { productInStock, shownColor } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  const soldOut = !productInStock(product);
  const onSale = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);

  return (
    <article className="flex flex-col">
      <div className="relative aspect-square bg-mist">
        {image ? (
          <Link href={`/products/${product.slug}`} className="absolute inset-0">
            <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
          </Link>
        ) : null}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1">
          {product.isNew ? <span className="pointer-events-none bg-white px-2 py-1 text-[11px] font-medium uppercase tracking-wide">New</span> : null}
          {onSale ? <span className="bg-ink px-2 py-1 text-[11px] font-medium uppercase tracking-wide text-white">Sale</span> : null}
          {soldOut ? <span className="bg-white px-2 py-1 text-[11px] font-medium uppercase tracking-wide">Sold out</span> : null}
        </div>
        <div className="absolute right-2 top-2 z-10">
          <WishlistButton slug={product.slug} name={product.name} />
        </div>
      </div>
      <div className="mt-3 flex flex-1 flex-col gap-1">
        <h3 className="text-sm font-medium text-ink">
          <Link href={`/products/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <Price price={product.price} compareAt={product.compareAtPrice} />
        <p className="text-xs text-muted">{soldOut ? "Sold out" : `In stock · shown in ${shownColor(product)}`}</p>
        <div className="mt-2">
          <QuickView product={product} />
        </div>
      </div>
    </article>
  );
}
