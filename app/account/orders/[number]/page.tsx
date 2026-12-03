import { AccountNav } from "@/components/account/account-nav";
import { StoredOrder } from "@/components/checkout/stored-order";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Order",
  robots: { index: false, follow: false },
};

export default function OrderPage({ params }: { params: Promise<{ number: string }> }) {
  return (
    <Suspense
      fallback={
        <Container className="py-16">
          <p className="text-sm text-muted">Loading order…</p>
        </Container>
      }
    >
      <Order params={params} />
    </Suspense>
  );
}

async function Order({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return (
    <>
      <Container className="pt-10">
        <AccountNav />
      </Container>
      <StoredOrder number={number} />
    </>
  );
}
