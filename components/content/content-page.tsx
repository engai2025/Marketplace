import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import type { ReactNode } from "react";

export function ContentPage({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: title }]} />
      <h1 className="mt-6 text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{lede}</p>
      <div className="mt-8 max-w-2xl space-y-4 text-sm leading-6 text-ink">{children}</div>
    </Container>
  );
}
