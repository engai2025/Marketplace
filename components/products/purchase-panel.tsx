"use client";

import { Button } from "@/components/ui/button";
import { QuantityInput } from "@/components/ui/quantity";
import { toast } from "@/components/ui/toast";
import { Price } from "@/components/products/price";
import { WishlistButton } from "@/components/products/wishlist-button";
import { cn } from "@/lib/cn";
import { productInStock } from "@/lib/catalog";
import { maxPurchasable } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export function PurchasePanel({
  product,
  onAdded,
  heading = "page",
}: {
  product: Product;
  onAdded?: () => void;
  heading?: "page" | "dialog";
}) {
  const router = useRouter();
  const addItem = useStore((state) => state.addItem);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const [color, setColor] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const variant = useMemo(
    () => product.variants.find((item) => item.color === color && item.size === size),
    [product.variants, color, size],
  );
  const max = variant ? maxPurchasable(variant.stock) : 1;
  const soldOut = !productInStock(product);

  function chooseColor(next: string) {
    setColor(next);
    setError(null);
    if (size) {
      const match = product.variants.find((item) => item.color === next && item.size === size);
      if (match && quantity > maxPurchasable(match.stock)) setQuantity(Math.max(1, maxPurchasable(match.stock)));
    }
  }

  function commit(redirect: boolean) {
    if (!variant) {
      setError(`Select a color and a ${product.optionLabel.toLowerCase()}.`);
      return;
    }
    if (variant.stock <= 0) {
      setError("That option is sold out.");
      return;
    }
    const result = addItem(variant.id, quantity);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError(null);
    toast(result.capped ? `Only ${result.max} of this option can be added.` : `${product.name} added to your cart.`);
    setCartOpen(true);
    onAdded?.();
    if (redirect) router.push("/checkout");
  }

  const stockText = !color || !size ? `Select a color and ${product.optionLabel.toLowerCase()} to see availability.` : variant && variant.stock > 0 ? (variant.stock === 1 ? "1 listed in this option." : `${variant.stock} listed in this option.`) : "Sold out in this option.";

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          {heading === "page" ? (
            <h1 className="text-3xl font-medium tracking-tight text-ink">{product.name}</h1>
          ) : (
            <p className="text-sm text-muted">Choose a color and size</p>
          )}
          <div className={heading === "page" ? "mt-3" : "mt-2"}>
            <Price price={product.price} compareAt={product.compareAtPrice} className="text-base" />
          </div>
        </div>
        <WishlistButton slug={product.slug} name={product.name} />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{product.description}</p>
      <p className="mt-4 text-sm text-ink" role="status">
        {soldOut ? "Sold out" : "Available to add"}
        <span className="mt-1 block text-muted">{stockText} Sample stock is not reserved at checkout.</span>
      </p>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Color{color ? `: ${color}` : ""}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.colors.map((option) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={color === option.name}
              onClick={() => chooseColor(option.name)}
              className={cn("inline-flex h-11 items-center gap-2 border px-3 text-sm", color === option.name ? "border-ink" : "border-line")}
            >
              <span className="h-3 w-3 border border-line" style={{ backgroundColor: option.hex }} aria-hidden="true" />
              {option.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">{product.optionLabel}{size ? `: ${size}` : ""}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.sizes.map((option) => {
            const match = color ? product.variants.find((item) => item.color === color && item.size === option) : undefined;
            const unavailable = Boolean(match && match.stock <= 0);
            return (
              <button
                key={option}
                type="button"
                aria-pressed={size === option}
                disabled={unavailable}
                onClick={() => {
                  setSize(option);
                  setError(null);
                  if (match && quantity > maxPurchasable(match.stock)) {
                    setQuantity(Math.max(1, maxPurchasable(match.stock) || 1));
                  }
                }}
                className={cn("h-11 min-w-14 border px-3 text-sm disabled:cursor-not-allowed disabled:line-through disabled:opacity-50", size === option ? "border-ink" : "border-line")}
              >
                {option}
                {unavailable ? <span className="sr-only">, sold out</span> : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <p className="text-sm font-medium">Quantity</p>
        <div className="mt-2">
          <QuantityInput value={Math.min(quantity, Math.max(max, 1))} max={Math.max(max, 1)} onChange={setQuantity} />
        </div>
      </div>

      {error ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={() => commit(false)} disabled={soldOut}>
          Add to cart
        </Button>
        <Button className="flex-1" variant="secondary" onClick={() => commit(true)} disabled={soldOut}>
          Buy now
        </Button>
      </div>
    </div>
  );
}
