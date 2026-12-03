"use client";

import { cn } from "@/lib/cn";
import { useHydrated, useStore } from "@/lib/store";
import { toast } from "@/components/ui/toast";
import { Heart } from "lucide-react";

export function WishlistButton({ slug, name }: { slug: string; name: string }) {
  const hydrated = useHydrated();
  const saved = useStore((state) => state.wishlist.includes(slug));
  const toggle = useStore((state) => state.toggleWishlist);
  const active = hydrated && saved;

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink shadow-sm hover:bg-white"
      onClick={() => {
        const added = toggle(slug);
        toast(added ? `${name} saved to your wishlist.` : `${name} removed from your wishlist.`);
      }}
    >
      <Heart className={cn("h-4 w-4", active && "fill-ink")} aria-hidden="true" />
    </button>
  );
}
