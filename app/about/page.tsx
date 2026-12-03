import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { categories } from "@/lib/catalog";
import { Eye, Store, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Marketplace, plus the vision and mission for this demo electronics store.",
  alternates: { canonical: "/about" },
};

const sections = [
  { href: "#about", label: "About" },
  { href: "#vision", label: "Vision" },
  { href: "#mission", label: "Mission" },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-ink text-white">
        <Container className="py-14 sm:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">About</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">About this marketplace.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">
            Marketplace is a demonstration store for phones, computers, tablets, audio, wearables, and the small gear that sits beside them. The catalog is sample content. Checkout does not charge a card or ship an order.
          </p>
          <nav aria-label="About sections" className="mt-8 flex flex-wrap gap-2">
            {sections.map((section) => (
              <a
                key={section.href}
                href={section.href}
                className="inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-sm font-medium text-white hover:bg-white hover:text-ink"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="grid gap-8 py-14 sm:py-16">
        <section id="about" className="scroll-mt-36 overflow-hidden border border-line bg-white">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 sm:p-10">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-accent text-white">
                <Store className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-3xl font-medium tracking-tight">About this marketplace</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                You can browse a device, pick a color and a configuration, and keep it in a wishlist or the cart. Those lists stay in this browser. There is no customer database and no admin dashboard.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                Prices on the product page are the prices checkout uses. The server recalculates the total from the catalog, so the browser cannot submit its own price.
              </p>
              <Link href="/shop" className={`${buttonClass()} mt-8`}>
                Browse products
              </Link>
            </div>
            <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-1">
              <Fact title="What you can do" body="Shop by category, search, filter, and place a demo order that stays on this device." />
              <Fact title="What stays sample" body="Stock numbers do not change, and nothing is charged or shipped." />
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          <section id="vision" className="scroll-mt-36 bg-mist p-6 sm:p-10">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-white text-accent">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent">Vision</p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight">A clear shelf for everyday devices.</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              The aim is a store that is easy to scan: a short catalog, plain prices, and categories you can reach from any page. The product should be the focus, not a crowded page.
            </p>
          </section>

          <section id="mission" className="scroll-mt-36 border border-line bg-white p-6 sm:p-10">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-white">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent">Mission</p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight">Show the device, then get out of the way.</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li>Keep phones, computers, tablets, audio, wearables, and accessories in one catalog.</li>
              <li>Let color and configuration be chosen before anything goes in the cart.</li>
              <li>Label demo checkout clearly, with no card fields and no charge.</li>
            </ul>
          </section>
        </div>

        <section aria-labelledby="catalog-heading" className="border-t border-line pt-12">
          <h2 id="catalog-heading" className="text-2xl font-medium tracking-tight">Shop by category</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Each category opens a filtered list. The product page names the color shown in the photograph.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/shop/${category.slug}`} className="block h-full border border-line bg-white px-4 py-4 hover:border-accent">
                  <span className="block text-base font-medium">{category.name}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{category.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}

function Fact({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-mist p-6 sm:p-8">
      <h3 className="text-base font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
    </div>
  );
}
