"use client";

import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/field";
import { welcomeDiscount } from "@/lib/pricing";
import { useHydrated, useStore } from "@/lib/store";
import { useId, useState } from "react";

export function DiscountField({ message }: { message: string | null }) {
  const stored = useStore((state) => state.discountCode);
  const hydrated = useHydrated();
  return <DiscountEditor key={hydrated ? stored : "loading"} stored={hydrated ? stored : ""} message={message} />;
}

function DiscountEditor({ stored, message }: { stored: string; message: string | null }) {
  const setDiscountCode = useStore((state) => state.setDiscountCode);
  const [value, setValue] = useState(stored);
  const fieldId = useId();

  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        setDiscountCode(value);
      }}
    >
      <div className="flex gap-2">
        <label className="sr-only" htmlFor={fieldId}>
          Discount code
        </label>
        <input
          id={fieldId}
          className={inputClass}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Discount code"
          autoComplete="off"
        />
        <Button type="submit" variant="secondary">
          Apply
        </Button>
      </div>
      <p className="text-xs text-muted">
        {welcomeDiscount.code} takes {welcomeDiscount.percent}% off orders of ${welcomeDiscount.minimumSubtotal / 100} or more.
      </p>
      {message ? (
        <p className="text-sm text-danger" role="alert">
          {message}
        </p>
      ) : stored ? (
        <p className="text-sm text-success" role="status">
          {stored} is applied.
        </p>
      ) : null}
    </form>
  );
}
