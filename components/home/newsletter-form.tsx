"use client";

import { Button } from "@/components/ui/button";
import { describedBy, inputClass } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { newsletterSchema, type NewsletterInput } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function NewsletterForm() {
  const subscribe = useStore((state) => state.subscribe);
  const [status, setStatus] = useState<"idle" | "loading" | "saved" | "exists">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  return (
    <form
      className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
      onSubmit={handleSubmit((values) => {
        setStatus("loading");
        const result = subscribe(values.email);
        setStatus(result === "saved" ? "saved" : "exists");
        if (result === "saved") reset();
      })}
      noValidate
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("newsletter-email", errors.email?.message)}
          className={inputClass}
          {...register("email")}
        />
        {errors.email ? (
          <p id="newsletter-email-error" className="mt-2 text-sm text-danger">
            {errors.email.message}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Saving…" : "Join the list"}
      </Button>
      {status === "saved" ? (
        <p className="text-sm text-success sm:basis-full" role="status">
          Saved on this device. No message will be sent, because email delivery is not connected.
        </p>
      ) : null}
      {status === "exists" ? (
        <p className="text-sm text-ink sm:basis-full" role="status">
          That email is already saved on this device.
        </p>
      ) : null}
    </form>
  );
}
