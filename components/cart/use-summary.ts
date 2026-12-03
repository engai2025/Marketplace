"use client";

import { resolveCart, summarize } from "@/lib/pricing";
import { useHydrated, useStore } from "@/lib/store";
import type { ShippingMethod } from "@/lib/types";

export function useSummary(method: ShippingMethod = "standard") {
  const cart = useStore((state) => state.cart);
  const code = useStore((state) => state.discountCode);
  const hydrated = useHydrated();
  const resolved = resolveCart(cart);
  const summary = summarize(resolved.lines, code, method);
  return { hydrated, lines: resolved.lines, issues: resolved.issues, summary, code };
}
