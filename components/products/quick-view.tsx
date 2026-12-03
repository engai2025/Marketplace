"use client";

import { PurchasePanel } from "@/components/products/purchase-panel";
import { buttonClass } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { shownColor } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";

export function QuickView({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const image = product.images[0];

  return (
    <>
      <button type="button" className={buttonClass("secondary", "h-10 w-full")} onClick={() => setOpen(true)}>
        Add to cart
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title={product.name} wide>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="relative aspect-square bg-mist">
              {image ? <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" /> : null}
            </div>
            <p className="mt-2 text-xs text-muted">Shown in {shownColor(product)}.</p>
          </div>
          <PurchasePanel product={product} onAdded={() => setOpen(false)} heading="dialog" />
        </div>
      </Dialog>
    </>
  );
}
