import { Container } from "@/components/ui/container";
import { categories } from "@/lib/catalog";
import Link from "next/link";

const help = [
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About this store" },
];

const policies = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/account/orders", label: "Orders on this device" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-footer text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em]">MARKETPLACE</p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
            A demo electronics store for phones, computers, and other devices. Orders stay in this browser. Nothing is charged, and nothing is shipped.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium">Shop</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <Link className="hover:text-white" href="/shop">
                All devices
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link className="hover:text-white" href={`/shop/${category.slug}`}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium">Help</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {help.map((link) => (
              <li key={link.href}>
                <Link className="hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium">Policies</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {policies.map((link) => (
              <li key={link.href}>
                <Link className="hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/75">Payment methods are not connected. Card icons are not shown.</p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-4 text-xs text-white/60">© 2026 Marketplace. Demo storefront.</Container>
      </div>
    </footer>
  );
}
