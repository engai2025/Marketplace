"use client";

import { DiscountField } from "@/components/cart/discount-field";
import { Totals } from "@/components/cart/totals";
import { useSummary } from "@/components/cart/use-summary";
import { Button, buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { QuantityInput } from "@/components/ui/quantity";
import { maxPurchasable, FREE_SHIPPING_CENTS } from "@/lib/pricing";
import { formatMoney } from "@/lib/money";
import { useStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function CartView() {
  const { hydrated, lines, issues, summary } = useSummary("standard");
  const setQuantity = useStore((state) => state.setQuantity);
  const removeItem = useStore((state) => state.removeItem);
  const clearCart = useStore((state) => state.clearCart);
  const [confirm, setConfirm] = useState(false);
  const blocked = issues.length > 0 || Boolean(summary.discountMessage);
  const remaining = Math.max(0, FREE_SHIPPING_CENTS - (summary.subtotal - summary.discount));

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-medium tracking-tight">Your cart</h1>
      {!hydrated ? (
        <div className="mt-8 h-40 bg-mist" />
      ) : lines.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="Your cart is empty" body="Phones, computers, and the rest of the catalog are in the shop." action={{ href: "/shop", label: "Continue shopping" }} />
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => {
              const max = line.variant ? maxPurchasable(line.variant.stock) : 1;
              return (
                <li key={line.variantId} className="flex gap-4 py-5">
                  <div className="relative h-28 w-24 shrink-0 bg-mist">
                    {line.product?.images[0] ? (
                      <Image src={line.product.images[0].src} alt={line.product.images[0].alt} fill className="object-cover" sizes="96px" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    {line.product ? (
                      <Link href={`/products/${line.product.slug}`} className="font-medium hover:underline">
                        {line.product.name}
                      </Link>
                    ) : (
                      <p className="font-medium">Unavailable item</p>
                    )}
                    {line.variant ? <p className="mt-1 text-sm text-muted">{line.variant.color} / {line.variant.size}</p> : null}
                    {line.issue ? (
                      <p className="mt-2 text-sm text-danger">{line.issue}</p>
                    ) : (
                      <p className="mt-2 text-sm tabular-nums">{formatMoney(line.unitPrice)}</p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {!line.missing && line.variant && line.variant.stock > 0 ? (
                        <QuantityInput value={line.quantity} max={Math.max(max, 1)} onChange={(value) => setQuantity(line.variantId, value)} />
                      ) : null}
                      <button type="button" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline" onClick={() => removeItem(line.variantId)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <aside className="h-fit space-y-5 border border-line p-5">
            <h2 className="text-base font-medium">Summary</h2>
            {remaining > 0 ? <p className="text-sm text-muted">Add {formatMoney(remaining)} for complimentary standard shipping.</p> : <p className="text-sm text-muted">Standard shipping is complimentary.</p>}
            <DiscountField message={summary.discountMessage} />
            {issues[0] ? <p className="text-sm text-danger" role="alert">{issues[0]}</p> : null}
            <Totals summary={summary} shippingLabel="Standard shipping" />
            {blocked ? (
              <Button className="w-full" disabled>
                Checkout
              </Button>
            ) : (
              <Link href="/checkout" className={`${buttonClass()} w-full`}>
                Checkout
              </Link>
            )}
            <Link href="/shop" className={`${buttonClass("secondary")} w-full`}>
              Continue shopping
            </Link>
            <button type="button" className="text-sm text-muted underline-offset-4 hover:underline" onClick={() => setConfirm(true)}>
              Clear cart
            </button>
          </aside>
        </div>
      )}
      <Dialog open={confirm} onClose={() => setConfirm(false)} title="Clear your cart?">
        <p className="text-sm text-muted">This removes every item saved on this device.</p>
        <div className="mt-6 flex gap-3">
          <Button
            variant="danger"
            onClick={() => {
              clearCart();
              setConfirm(false);
            }}
          >
            Clear cart
          </Button>
          <Button variant="secondary" onClick={() => setConfirm(false)}>
            Keep items
          </Button>
        </div>
      </Dialog>
    </Container>
  );
}
