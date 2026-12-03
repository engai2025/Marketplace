"use client";

import { SearchField } from "@/components/layout/search-field";
import { categories, products } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { useHydrated, useStore } from "@/lib/store";
import type { Category } from "@/lib/types";
import { Headphones, Heart, Keyboard, Laptop, Menu, ShoppingBag, Smartphone, Tablet, User, Watch, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentType } from "react";

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Products" },
];

const icons: Record<Category["slug"], ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  phones: Smartphone,
  computers: Laptop,
  tablets: Tablet,
  audio: Headphones,
  wearables: Watch,
  accessories: Keyboard,
};

function pageActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/products");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const [navOpen, setNavOpen] = useState(false);
  const cartCount = useStore((state) => state.cart.reduce((sum, line) => sum + line.quantity, 0));
  const wishCount = useStore((state) => state.wishlist.length);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const shownCart = hydrated ? cartCount : 0;
  const shownWish = hydrated ? wishCount : 0;

  return (
    <header className="sticky top-0 z-40 bg-ink text-white shadow-md">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
        <button
          type="button"
          className={cn(
            "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden",
            navOpen && "bg-white/15",
          )}
          aria-expanded={navOpen}
          aria-controls="site-navigation"
          aria-label={navOpen ? "Close menu" : "Open menu"}
          onClick={() => setNavOpen((open) => !open)}
        >
          {navOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-sm font-semibold text-white">M</span>
          <span className="text-base font-semibold tracking-tight">Marketplace</span>
        </Link>
        <nav aria-label="Pages" className="hidden items-center gap-1 md:flex">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={pageActive(pathname, page.href) ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center rounded-full px-3 text-sm font-medium lg:px-4",
                pageActive(pathname, page.href) ? "bg-white text-ink" : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              {page.label}
            </Link>
          ))}
        </nav>
        <div className="hidden min-w-0 flex-1 px-1 md:block lg:px-2">
          <SearchField />
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Link href="/account" className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm text-white hover:bg-white/10" aria-label="Account">
            <User className="h-5 w-5" aria-hidden="true" />
            <span className="hidden xl:inline">Account</span>
          </Link>
          <Link href="/account/wishlist" className="relative grid h-11 w-11 place-items-center rounded-lg text-white hover:bg-white/10" aria-label={shownWish ? `Wishlist, ${shownWish} saved` : "Wishlist"}>
            <Heart className="h-5 w-5" aria-hidden="true" />
            <Count value={shownWish} />
          </Link>
          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-lg text-white hover:bg-white/10"
            aria-label={shownCart ? `Open cart, ${shownCart} items` : "Open cart"}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <Count value={shownCart} />
          </button>
        </div>
      </div>
      <div id="site-navigation" className={cn("border-t border-white/10 bg-mist text-ink", navOpen ? "block" : "hidden lg:block")}>
          <div className="mx-auto w-full max-w-7xl space-y-3 px-3 py-3 md:hidden">
            <SearchField />
            <nav aria-label="Pages">
              <ul className="grid grid-cols-3 gap-2">
                {pages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={pageActive(pathname, page.href) ? "page" : undefined}
                      className={cn(
                        "flex h-11 items-center justify-center rounded-md border text-sm font-medium",
                        pageActive(pathname, page.href) ? "border-accent bg-accent text-white" : "border-line bg-white text-ink",
                      )}
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <nav aria-label="Product categories">
            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-2 px-3 py-3 sm:px-6 lg:px-8">
              <Link href="/shop" className={cn("inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium sm:px-4", pathname === "/shop" ? "bg-white text-accent shadow-sm" : "text-ink hover:bg-white")}>
                All devices
              </Link>
              {categories.map((category) => (
                <CategoryLink key={category.slug} category={category} active={pathname === `/shop/${category.slug}`} />
              ))}
              <Link href="/shop?sort=newest" className="inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium text-ink hover:bg-white sm:px-4 lg:ml-auto">
                New
              </Link>
            </div>
          </nav>
      </div>
    </header>
  );
}

function CategoryLink({ category, active }: { category: Category; active: boolean }) {
  const Icon = icons[category.slug];
  const highlights = products.filter((product) => product.category === category.slug).slice(0, 3);
  return (
    <div className="group relative">
      <Link
        href={`/shop/${category.slug}`}
        className={cn("inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium sm:px-4", active ? "bg-white text-accent shadow-sm" : "text-ink hover:bg-white")}
        aria-current={active ? "page" : undefined}
      >
        <Icon className="h-4 w-4" aria-hidden />
        {category.name}
      </Link>
      <div className="pointer-events-none invisible absolute left-0 top-full z-30 hidden w-72 border border-line bg-white p-4 opacity-0 shadow-sm group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 lg:block">
        <p className="text-sm leading-6 text-muted">{category.description}</p>
        <ul className="mt-3 space-y-1">
          {highlights.map((product) => (
            <li key={product.id}>
              <Link href={`/products/${product.slug}`} className="block rounded-md px-2 py-1.5 text-sm font-medium hover:bg-mist">
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={`/shop/${category.slug}`} className="mt-3 block text-sm font-medium text-accent">
          Shop all {category.name.toLowerCase()}
        </Link>
      </div>
    </div>
  );
}

function Count({ value }: { value: number }) {
  if (value <= 0) return null;
  return <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-medium text-white">{value}</span>;
}
