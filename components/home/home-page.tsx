import { NewsletterForm } from "@/components/home/newsletter-form";
import { ProductCard } from "@/components/products/product-card";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { bestSellers, categories, featuredProducts, imagery, newArrivals, products } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { EXPRESS_SHIPPING_CENTS, FREE_SHIPPING_CENTS, STANDARD_SHIPPING_CENTS } from "@/lib/pricing";
import { ArrowRight, Headphones, Laptop, MessageCircle, RotateCcw, Smartphone, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const lowestPrice = Math.min(...products.map((product) => product.price));

export function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-ink text-white">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="rise text-xs font-medium uppercase tracking-[0.16em] text-white/70">Phones, computers, and more</p>
            <h1 className="rise rise-2 mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">Devices that stay out of the way.</h1>
            <p className="rise rise-3 mt-5 max-w-lg text-base leading-7 text-white/75">
              Marketplace is a short electronics catalog: phones, laptops, tablets, audio, a watch, and the desk gear that goes with them. Prices stay on the product, and demo checkout does not charge a card.
            </p>
            <div className="rise rise-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className={buttonClass()}>
                Shop devices
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/about" className="inline-flex h-11 items-center justify-center rounded-md border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink">
                About Marketplace
              </Link>
            </div>
            <ul className="mt-8 grid max-w-lg grid-cols-3 gap-3 text-sm">
              <QuickLink href="/shop/phones" icon={<Smartphone className="h-4 w-4" aria-hidden="true" />} label="Phones" />
              <QuickLink href="/shop/computers" icon={<Laptop className="h-4 w-4" aria-hidden="true" />} label="Computers" />
              <QuickLink href="/shop/audio" icon={<Headphones className="h-4 w-4" aria-hidden="true" />} label="Audio" />
            </ul>
          </div>
          <div className="rise rise-3 relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/10 shadow-2xl">
              <Image src={imagery.hero.src} alt={imagery.hero.alt} fill priority className="object-cover transition-transform duration-700 hover:scale-[1.04]" sizes="(max-width: 1024px) 100vw, 48vw" />
            </div>
            <p className="absolute -left-2 bottom-6 hidden rounded-xl bg-white px-4 py-3 text-ink shadow-lg sm:block">
              <span className="block text-xs font-medium uppercase tracking-[0.14em] text-muted">{products.length} devices</span>
              <span className="mt-1 block text-sm font-medium">From {formatMoney(lowestPrice)}</span>
            </p>
          </div>
        </Container>
      </section>

      <section id="devices" className="scroll-mt-36 py-16">
        <Container>
          <SectionTitle eyebrow="Browse" title="Shop by device" href="/shop" action="All devices" />
          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link key={category.slug} href={`/shop/${category.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
                <div className="relative aspect-[5/4] overflow-hidden bg-mist">
                  <Image src={category.image} alt={category.imageAlt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="flex items-end justify-between gap-3 px-4 py-4">
                  <div>
                    <h3 className="text-base font-medium">{category.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{category.description}</p>
                  </div>
                  <ArrowRight className="mb-1 h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="featured" className="scroll-mt-36 bg-mist py-16">
        <Container>
          <SectionTitle eyebrow="Selected" title="Featured devices" href="/shop" action="Shop all" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="transition duration-300 hover:-translate-y-1">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid overflow-hidden rounded-2xl bg-ink text-white lg:grid-cols-2">
          <div className="px-6 py-12 sm:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">Phones</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight">Start with the Helio Phone.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/75">
              Graphite or silver, from 128 GB. Complimentary standard shipping starts at {formatMoney(FREE_SHIPPING_CENTS)}. This is a sample device, and checkout will not charge you.
            </p>
            <Link href="/products/helio-phone" className={`${buttonClass()} mt-6 bg-white text-ink hover:bg-mist`}>
              View the phone
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="group relative min-h-72 overflow-hidden">
            <Image src={imagery.desk.src} alt={imagery.desk.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </Container>
      </section>

      <section id="new" className="scroll-mt-36 pb-16">
        <Container className="grid gap-16">
          <div>
            <SectionTitle eyebrow="Just added" title="New arrivals" href="/shop?sort=newest" action="Sort by newest" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3">
              {newArrivals.map((product) => (
                <div key={product.id} className="transition duration-300 hover:-translate-y-1">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Most chosen" title="Best sellers" href="/shop" action="Browse the shop" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
              {bestSellers.map((product) => (
                <div key={product.id} className="transition duration-300 hover:-translate-y-1">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist">
        <Container className="grid gap-4 py-14 sm:grid-cols-3">
          <Trust icon={<Truck className="h-5 w-5" aria-hidden="true" />} title="Shipping" body={`Standard shipping is ${formatMoney(STANDARD_SHIPPING_CENTS)}, or complimentary over ${formatMoney(FREE_SHIPPING_CENTS)}. Express is a flat ${formatMoney(EXPRESS_SHIPPING_CENTS)}. These are demo rates, not live carrier quotes.`} />
          <Trust icon={<RotateCcw className="h-5 w-5" aria-hidden="true" />} title="Returns" body="The stated policy is 30 days for unopened devices. This demo does not collect returns or send replacements." />
          <Trust icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} title="Support" body="The contact form checks your message and stops there. No inbox is connected, and checkout never asks for a card." />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid items-center gap-8 rounded-2xl border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="text-3xl font-medium tracking-tight">Notes on new devices</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted">A short list for launches and restocks. Your email is saved in this browser only, and nothing is sent.</p>
            </div>
            <NewsletterForm />
          </div>
        </Container>
      </section>
    </>
  );
}

function QuickLink({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  return (
    <li>
      <Link href={href} className="block rounded-xl border border-white/15 bg-white/5 px-3 py-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-ink">
        <span className="text-accent">{icon}</span>
        <p className="mt-2 font-medium">{label}</p>
      </Link>
    </li>
  );
}

function SectionTitle({ eyebrow, title, href, action }: { eyebrow: string; title: string; href: string; action: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">{title}</h2>
      </div>
      <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline">
        {action}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

function Trust({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-mist text-accent">{icon}</div>
      <h2 className="mt-4 text-base font-medium">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
    </div>
  );
}
