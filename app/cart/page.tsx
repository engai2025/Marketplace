import { CartView } from "@/components/cart/cart-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bag",
  description: "Review the devices in your Marketplace cart.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartView />;
}
