"use client";

import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/cn";
import type { CatalogImage } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, name }: { images: CatalogImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const image = images[active] ?? images[0];
  if (!image) return null;

  return (
    <div>
      <button type="button" className="relative block aspect-square w-full bg-mist" onClick={() => setZoom(true)} aria-label={`Enlarge photograph of ${name}`}>
        <Image src={image.src} alt={image.alt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
      </button>
      {images.length > 1 ? (
        <ul className="mt-3 flex gap-2">
          {images.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                aria-label={`Show photograph ${index + 1} of ${name}`}
                aria-pressed={index === active}
                className={cn("relative h-20 w-16 border bg-mist", index === active ? "border-ink" : "border-line")}
                onClick={() => setActive(index)}
              >
                <Image src={item.src} alt="" fill className="object-cover" sizes="64px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <Dialog open={zoom} onClose={() => setZoom(false)} title={image.alt}>
        <div className="relative mx-auto aspect-square w-full max-w-xl bg-mist">
          <Image src={image.src} alt={image.alt} fill className="object-contain" sizes="90vw" />
        </div>
      </Dialog>
    </div>
  );
}
