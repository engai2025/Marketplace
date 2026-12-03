import { OrdersList } from "@/components/account/orders-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return <OrdersList />;
}
