"use server";

import { randomInt } from "node:crypto";
import { resolveCart, summarize } from "@/lib/pricing";
import type { PlacedOrder } from "@/lib/types";
import { placeOrderSchema } from "@/lib/validators";

function orderNumber() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let index = 0; index < 6; index += 1) {
    suffix += alphabet[randomInt(alphabet.length)] ?? "A";
  }
  return `ALD-${suffix}`;
}

export async function placeOrder(
  input: unknown,
): Promise<{ ok: true; order: PlacedOrder } | { ok: false; message: string }> {
  const parsed = placeOrderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form and try again." };
  }

  const resolved = resolveCart(parsed.data.items);
  if (resolved.issues.length > 0) {
    return { ok: false, message: resolved.issues[0] ?? "Check the items in your cart." };
  }

  const summary = summarize(resolved.lines, parsed.data.discountCode ?? "", parsed.data.shippingMethod);
  if (summary.discountMessage) return { ok: false, message: summary.discountMessage };
  if (summary.purchasableCount === 0) return { ok: false, message: "Your cart is empty." };

  const order: PlacedOrder = {
    number: orderNumber(),
    createdAt: new Date().toISOString(),
    email: parsed.data.email,
    shippingMethod: parsed.data.shippingMethod,
    address: {
      fullName: parsed.data.fullName,
      line1: parsed.data.line1,
      line2: parsed.data.line2 || undefined,
      city: parsed.data.city,
      region: parsed.data.region,
      postalCode: parsed.data.postalCode,
      country: parsed.data.country,
      phone: parsed.data.phone,
    },
    items: resolved.lines.flatMap((line) => {
      if (line.missing || line.issue || !line.product || !line.variant) return [];
      return [
        {
          variantId: line.variantId,
          productSlug: line.product.slug,
          productName: line.product.name,
          variantLabel: `${line.variant.color} / ${line.variant.size}`,
          sku: line.variant.sku,
          image: line.product.images[0]?.src ?? "",
          imageAlt: line.product.images[0]?.alt ?? line.product.name,
          unitPrice: line.unitPrice,
          quantity: line.quantity,
          lineTotal: line.lineTotal,
        },
      ];
    }),
    subtotal: summary.subtotal,
    discount: summary.discount,
    discountCode: summary.discountCode,
    shipping: summary.shipping,
    total: summary.total,
    payment: {
      provider: "demo",
      simulated: true,
      status: "not_charged",
    },
  };

  return { ok: true, order };
}
