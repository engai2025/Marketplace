"use client";

import { OrderDetails } from "@/components/checkout/order-details";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { useHydrated, useStore } from "@/lib/store";

export function StoredOrder({ number }: { number: string }) {
  const hydrated = useHydrated();
  const order = useStore((state) => state.orders.find((item) => item.number === number));

  if (!hydrated) {
    return (
      <Container className="py-12">
        <div className="h-40 bg-mist" />
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="py-12">
        <EmptyState
          title="Order not on this device"
          body="Demo orders are saved in this browser only. This number is not in the local order list."
          action={{ href: "/account/orders", label: "View saved orders" }}
        />
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <p className="text-sm text-muted">Order number</p>
      <h1 className="mt-1 font-mono text-3xl font-medium tracking-tight">{order.number}</h1>
      <div className="mt-8">
        <OrderDetails order={order} />
      </div>
    </Container>
  );
}
