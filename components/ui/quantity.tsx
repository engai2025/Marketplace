"use client";

import { cn } from "@/lib/cn";
import { Minus, Plus } from "lucide-react";

export function QuantityInput({
  value,
  min = 1,
  max,
  onChange,
  label = "Quantity",
}: {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  label?: string;
}) {
  return (
    <div className="inline-flex h-11 items-center border border-line">
      <button
        type="button"
        className="grid h-11 w-11 place-items-center disabled:opacity-40"
        aria-label={`Decrease ${label.toLowerCase()}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <input
        aria-label={label}
        inputMode="numeric"
        className="h-11 w-12 border-x border-line bg-white text-center text-sm tabular-nums outline-none"
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (!Number.isFinite(next)) return;
          onChange(Math.max(min, Math.min(max, Math.floor(next))));
        }}
      />
      <button
        type="button"
        className={cn("grid h-11 w-11 place-items-center disabled:opacity-40")}
        aria-label={`Increase ${label.toLowerCase()}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
