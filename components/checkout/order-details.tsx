import { formatMoney } from "@/lib/money";
import type { PlacedOrder } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export function OrderDetails({ order }: { order: PlacedOrder }) {
  const placed = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt));
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <p className="border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-ink">
          Demo order {order.number}. Payment status: not charged. Fulfillment status: not shipped. This is not a real transaction.
        </p>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {order.items.map((item) => (
            <li key={`${item.variantId}-${item.sku}`} className="flex gap-4 py-4">
              <div className="relative h-24 w-20 shrink-0 bg-mist">
                {item.image ? <Image src={item.image} alt={item.imageAlt} fill className="object-cover" sizes="80px" /> : null}
              </div>
              <div className="min-w-0">
                <Link href={`/products/${item.productSlug}`} className="font-medium hover:underline">
                  {item.productName}
                </Link>
                <p className="text-sm text-muted">{item.variantLabel}</p>
                <p className="text-sm text-muted">SKU {item.sku}</p>
                <p className="mt-1 text-sm tabular-nums">
                  {item.quantity} × {formatMoney(item.unitPrice)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <aside className="space-y-4 border border-line p-5 text-sm">
        <h2 className="text-base font-medium">Summary</h2>
        <p className="text-muted">Placed {placed}</p>
        <p>{order.email}</p>
        <address className="not-italic text-muted">
          {order.address.fullName}
          <br />
          {order.address.line1}
          {order.address.line2 ? <><br />{order.address.line2}</> : null}
          <br />
          {order.address.city}, {order.address.region} {order.address.postalCode}
          <br />
          {order.address.country}
          <br />
          {order.address.phone}
        </address>
        <p>Delivery: {order.shippingMethod === "express" ? "Express" : "Standard"}</p>
        <dl className="space-y-1">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatMoney(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Discount</dt><dd className="tabular-nums">{formatMoney(order.discount)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular-nums">{formatMoney(order.shipping)}</dd></div>
          <div className="flex justify-between font-medium"><dt>Total</dt><dd className="tabular-nums">{formatMoney(order.total)}</dd></div>
        </dl>
        <p className="text-muted">Tax was not calculated. Payment provider: demo.</p>
      </aside>
    </div>
  );
}
