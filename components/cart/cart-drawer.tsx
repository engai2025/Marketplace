"use client";

import { DiscountField } from "@/components/cart/discount-field";
import { Totals } from "@/components/cart/totals";
import { useSummary } from "@/components/cart/use-summary";
import { buttonClass } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { FREE_SHIPPING_CENTS } from "@/lib/pricing";
import { formatMoney } from "@/lib/money";
import { useStore } from "@/lib/store";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function CartDrawer() {
  const open = useStore((state) => state.cartOpen);
  const setOpen = useStore((state) => state.setCartOpen);
  const setQuantity = useStore((state) => state.setQuantity);
  const removeItem = useStore((state) => state.removeItem);
  const { hydrated, lines, issues, summary } = useSummary("standard");
  const remaining = Math.max(0, FREE_SHIPPING_CENTS - (summary.subtotal - summary.discount));

  return (
    <Dialog open={open} onClose={() => setOpen(false)} title="Your cart" align="end">
      {!hydrated ? (
        <p className="text-sm text-muted">Loading your cart…</p>
      ) : lines.length === 0 ? (
        <div>
          <p className="text-sm text-muted">Your cart is empty.</p>
          <Link href="/shop" className={`${buttonClass()} mt-6`} onClick={() => setOpen(false)}>
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <ul className="space-y-4">
            {lines.map((line) => (
              <li key={line.variantId} className="flex gap-3">
                <div className="relative h-24 w-20 shrink-0 bg-mist">
                  {line.product?.images[0] ? (
                    <Image src={line.product.images[0].src} alt={line.product.images[0].alt} fill className="object-cover" sizes="80px" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  {line.product ? (
                    <Link href={`/products/${line.product.slug}`} className="text-sm font-medium" onClick={() => setOpen(false)}>
                      {line.product.name}
                    </Link>
                  ) : (
                    <p className="text-sm font-medium">Unavailable item</p>
                  )}
                  {line.variant ? <p className="text-xs text-muted">{line.variant.color} / {line.variant.size}</p> : null}
                  {line.issue ? <p className="mt-1 text-xs text-danger">{line.issue}</p> : <p className="mt-1 text-sm tabular-nums">{formatMoney(line.lineTotal)}</p>}
                  <div className="mt-2 flex items-center gap-2">
                    {!line.missing && !line.issue ? (
                      <div className="inline-flex h-9 items-center border border-line">
                        <button type="button" className="grid h-9 w-9 place-items-center" aria-label="Decrease quantity" onClick={() => (line.quantity <= 1 ? removeItem(line.variantId) : setQuantity(line.variantId, line.quantity - 1))}>
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm tabular-nums">{line.quantity}</span>
                        <button type="button" className="grid h-9 w-9 place-items-center" aria-label="Increase quantity" onClick={() => setQuantity(line.variantId, line.quantity + 1)}>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : null}
                    <button type="button" className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink" onClick={() => removeItem(line.variantId)}>
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {issues[0] ? <p className="text-sm text-danger" role="alert">{issues[0]}</p> : null}
          {remaining > 0 && summary.subtotal > 0 ? (
            <p className="text-sm text-muted">Add {formatMoney(remaining)} for complimentary standard shipping.</p>
          ) : summary.subtotal > 0 ? (
            <p className="text-sm text-muted">Standard shipping is complimentary for this cart.</p>
          ) : null}
          <DiscountField message={summary.discountMessage} />
          <Totals summary={summary} shippingLabel="Standard shipping" />
          <div className="flex flex-col gap-2">
            <Link
              href="/checkout"
              aria-disabled={issues.length > 0 || Boolean(summary.discountMessage)}
              className={buttonClass("primary", issues.length > 0 || summary.discountMessage ? "pointer-events-none opacity-50" : undefined)}
              onClick={() => setOpen(false)}
            >
              Checkout
            </Link>
            <Link href="/cart" className={buttonClass("secondary")} onClick={() => setOpen(false)}>
              View cart
            </Link>
          </div>
        </div>
      )}
    </Dialog>
  );
}
