import { getVariant } from "@/lib/catalog";
import type { CartLineInput, Product, ShippingMethod, Variant } from "@/lib/types";

export const FREE_SHIPPING_CENTS = 15000;
export const STANDARD_SHIPPING_CENTS = 800;
export const EXPRESS_SHIPPING_CENTS = 1800;
export const MAX_LINE_QUANTITY = 8;

export const welcomeDiscount = {
  code: "WELCOME10",
  percent: 10,
  minimumSubtotal: 7500,
} as const;

export function maxPurchasable(stock: number) {
  return Math.max(0, Math.min(stock, MAX_LINE_QUANTITY));
}

export type ResolvedLine = {
  variantId: string;
  quantity: number;
  missing: boolean;
  product?: Product;
  variant?: Variant;
  unitPrice: number;
  lineTotal: number;
  issue: string | null;
};

export type Summary = {
  subtotal: number;
  discount: number;
  discountCode: string | null;
  discountMessage: string | null;
  shipping: number;
  total: number;
  purchasableCount: number;
};

export function resolveCart(items: CartLineInput[]): { lines: ResolvedLine[]; issues: string[] } {
  const lines = items.map((item) => {
    const found = getVariant(item.variantId);
    if (!found) {
      return {
        variantId: item.variantId,
        quantity: item.quantity,
        missing: true,
        unitPrice: 0,
        lineTotal: 0,
        issue: "An item in your cart is no longer in the catalog.",
      } satisfies ResolvedLine;
    }

    const max = maxPurchasable(found.variant.stock);
    let issue: string | null = null;
    if (found.variant.stock <= 0) {
      issue = `${found.product.name} in ${found.variant.color} / ${found.variant.size} is sold out.`;
    } else if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      issue = "Enter a quantity of at least 1.";
    } else if (item.quantity > max) {
      issue = `Only ${max} of ${found.product.name} in ${found.variant.color} / ${found.variant.size} can be added.`;
    }

    const unitPrice = found.product.price;
    return {
      variantId: item.variantId,
      quantity: item.quantity,
      missing: false,
      product: found.product,
      variant: found.variant,
      unitPrice,
      lineTotal: issue ? 0 : unitPrice * item.quantity,
      issue,
    } satisfies ResolvedLine;
  });

  return {
    lines,
    issues: lines.flatMap((line) => (line.issue ? [line.issue] : [])),
  };
}

export function discountFor(subtotal: number, rawCode: string) {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { discount: 0, discountCode: null as string | null, discountMessage: null as string | null };
  }
  if (code !== welcomeDiscount.code) {
    return { discount: 0, discountCode: null, discountMessage: "That code is not recognized." };
  }
  if (subtotal < welcomeDiscount.minimumSubtotal) {
    return {
      discount: 0,
      discountCode: null,
      discountMessage: "WELCOME10 applies to orders of $75 or more.",
    };
  }
  return {
    discount: Math.round(subtotal * (welcomeDiscount.percent / 100)),
    discountCode: welcomeDiscount.code,
    discountMessage: null,
  };
}

export function shippingCost(discountedSubtotal: number, method: ShippingMethod) {
  if (discountedSubtotal <= 0) return 0;
  if (method === "express") return EXPRESS_SHIPPING_CENTS;
  if (discountedSubtotal >= FREE_SHIPPING_CENTS) return 0;
  return STANDARD_SHIPPING_CENTS;
}

export function summarize(lines: ResolvedLine[], rawCode: string, method: ShippingMethod): Summary {
  const purchasable = lines.filter((line) => !line.missing && !line.issue);
  const subtotal = purchasable.reduce((sum, line) => sum + line.lineTotal, 0);
  const discount = discountFor(subtotal, rawCode);
  const discountedSubtotal = Math.max(0, subtotal - discount.discount);
  const shipping = shippingCost(discountedSubtotal, method);
  return {
    subtotal,
    discount: discount.discount,
    discountCode: discount.discountCode,
    discountMessage: discount.discountMessage,
    shipping,
    total: discountedSubtotal + shipping,
    purchasableCount: purchasable.reduce((sum, line) => sum + line.quantity, 0),
  };
}
