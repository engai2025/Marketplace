"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-20">
      <h1 className="text-3xl font-medium tracking-tight">This page could not be loaded.</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted">Try again. If it keeps happening, go back to the shop.</p>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </Container>
  );
}
