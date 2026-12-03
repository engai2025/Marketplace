import { StoredOrder } from "@/components/checkout/stored-order";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Order confirmation",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage({ params }: { params: Promise<{ number: string }> }) {
  return (
    <Suspense
      fallback={
        <Container className="py-16">
          <p className="text-sm text-muted">Loading order…</p>
        </Container>
      }
    >
      <Confirmation params={params} />
    </Suspense>
  );
}

async function Confirmation({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return <StoredOrder number={number} />;
}
