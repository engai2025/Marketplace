"use client";

import { AccountNav } from "@/components/account/account-nav";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { formatMoney } from "@/lib/money";
import { useHydrated, useStore } from "@/lib/store";
import Link from "next/link";

export function OrdersList() {
  const hydrated = useHydrated();
  const orders = useStore((state) => state.orders);

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-medium tracking-tight">Orders</h1>
      <p className="mt-3 text-sm text-muted">Demo orders saved on this device. None of these were charged or shipped.</p>
      <div className="mt-8">
        <AccountNav />
      </div>
      {!hydrated ? (
        <div className="h-32 bg-mist" />
      ) : orders.length === 0 ? (
        <EmptyState title="No orders yet" body="When you place a demo order, it will appear here." action={{ href: "/shop", label: "Continue shopping" }} />
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {orders.map((order) => (
            <li key={order.number} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <Link href={`/account/orders/${order.number}`} className="font-mono font-medium hover:underline">
                  {order.number}
                </Link>
                <p className="text-sm text-muted">
                  {new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(order.createdAt))} · Not charged
                </p>
              </div>
              <p className="text-sm tabular-nums">{formatMoney(order.total)}</p>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
