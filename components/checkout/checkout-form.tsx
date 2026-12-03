"use client";

import { DiscountField } from "@/components/cart/discount-field";
import { Totals } from "@/components/cart/totals";
import { useSummary } from "@/components/cart/use-summary";
import { Button, buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { describedBy, Field, inputClass } from "@/components/ui/field";
import { placeOrder } from "@/lib/orders";
import { EXPRESS_SHIPPING_CENTS, FREE_SHIPPING_CENTS, STANDARD_SHIPPING_CENTS } from "@/lib/pricing";
import { formatMoney } from "@/lib/money";
import { useHydrated, useStore } from "@/lib/store";
import { countries, type ShippingMethod } from "@/lib/types";
import { checkoutSchema, type CheckoutInput } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

export function CheckoutForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const cart = useStore((state) => state.cart);
  const code = useStore((state) => state.discountCode);
  const addOrder = useStore((state) => state.addOrder);
  const clearCart = useStore((state) => state.clearCart);
  const setDiscountCode = useStore((state) => state.setDiscountCode);
  const profile = useStore((state) => state.profile);
  const addresses = useStore((state) => state.addresses);
  const saveAddress = useStore((state) => state.saveAddress);
  const [serverError, setServerError] = useState<string | null>(null);
  const prefilled = useRef(false);

  const form = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      fullName: "",
      line1: "",
      line2: "",
      city: "",
      region: "",
      postalCode: "",
      country: "United States",
      phone: "",
      shippingMethod: "standard",
      discountCode: "",
      acknowledge: false,
      saveAddress: false,
    },
  });

  const method = useWatch({ control: form.control, name: "shippingMethod" });
  const { lines, issues, summary } = useSummary(method);

  useEffect(() => {
    if (!hydrated || prefilled.current) return;
    prefilled.current = true;
    if (profile.email) form.setValue("email", profile.email);
    if (profile.phone) form.setValue("phone", profile.phone);
    const address = addresses.find((item) => item.isDefault) ?? addresses[0];
    if (!address) {
      if (profile.name) form.setValue("fullName", profile.name);
      return;
    }
    form.setValue("fullName", address.fullName);
    form.setValue("line1", address.line1);
    form.setValue("line2", address.line2 ?? "");
    form.setValue("city", address.city);
    form.setValue("region", address.region);
    form.setValue("postalCode", address.postalCode);
    form.setValue("country", address.country);
    form.setValue("phone", address.phone);
  }, [addresses, form, hydrated, profile]);

  if (!hydrated) return <Container className="py-16"><div className="h-40 bg-mist" /></Container>;
  if (cart.length === 0) {
    return (
      <Container className="py-12">
        <EmptyState title="Nothing to check out" body="Add a device to your cart before checkout." action={{ href: "/shop", label: "Continue shopping" }} />
      </Container>
    );
  }

  const blocked = issues.length > 0 || Boolean(summary.discountMessage);

  return (
    <Container className="py-10">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Demo checkout</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Checkout</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        This places a demonstration order on this device. No card is collected, nothing is charged, and nothing is shipped.
      </p>
      <form
        className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]"
        noValidate
        onSubmit={form.handleSubmit(async (values) => {
          setServerError(null);
          if (blocked) {
            setServerError(issues[0] ?? summary.discountMessage ?? "Review your cart before placing the order.");
            return;
          }
          const result = await placeOrder({
            ...values,
            discountCode: code,
            items: cart,
          });
          if (!result.ok) {
            setServerError(result.message);
            return;
          }
          addOrder(result.order);
          if (values.saveAddress) {
            saveAddress({
              fullName: values.fullName,
              line1: values.line1,
              line2: values.line2,
              city: values.city,
              region: values.region,
              postalCode: values.postalCode,
              country: values.country,
              phone: values.phone,
            });
          }
          clearCart();
          setDiscountCode("");
          router.push(`/checkout/confirmation/${result.order.number}`);
        })}
      >
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-lg font-medium">Contact</h2>
            <Field label="Email" htmlFor="email" error={form.formState.errors.email?.message}>
              <input id="email" type="email" autoComplete="email" className={inputClass} aria-invalid={Boolean(form.formState.errors.email)} aria-describedby={describedBy("email", form.formState.errors.email?.message)} {...form.register("email")} />
            </Field>
          </section>
          <section className="space-y-4">
            <h2 className="text-lg font-medium">Shipping address</h2>
            {addresses.length > 0 ? (
              <label className="block text-sm">
                Saved on this device
                <select
                  className={`${inputClass} mt-1.5`}
                  defaultValue=""
                  onChange={(event) => {
                    const address = addresses.find((item) => item.id === event.target.value);
                    if (!address) return;
                    form.setValue("fullName", address.fullName);
                    form.setValue("line1", address.line1);
                    form.setValue("line2", address.line2 ?? "");
                    form.setValue("city", address.city);
                    form.setValue("region", address.region);
                    form.setValue("postalCode", address.postalCode);
                    form.setValue("country", address.country);
                    form.setValue("phone", address.phone);
                  }}
                >
                  <option value="">Enter a new address</option>
                  {addresses.map((address) => (
                    <option key={address.id} value={address.id}>
                      {address.fullName}, {address.city}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <Field label="Full name" htmlFor="fullName" error={form.formState.errors.fullName?.message}>
              <input id="fullName" autoComplete="name" className={inputClass} aria-invalid={Boolean(form.formState.errors.fullName)} aria-describedby={describedBy("fullName", form.formState.errors.fullName?.message)} {...form.register("fullName")} />
            </Field>
            <Field label="Address" htmlFor="line1" error={form.formState.errors.line1?.message}>
              <input id="line1" autoComplete="address-line1" className={inputClass} aria-invalid={Boolean(form.formState.errors.line1)} aria-describedby={describedBy("line1", form.formState.errors.line1?.message)} {...form.register("line1")} />
            </Field>
            <Field label="Apartment, suite (optional)" htmlFor="line2" error={form.formState.errors.line2?.message}>
              <input id="line2" autoComplete="address-line2" className={inputClass} {...form.register("line2")} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City" htmlFor="city" error={form.formState.errors.city?.message}>
                <input id="city" autoComplete="address-level2" className={inputClass} aria-invalid={Boolean(form.formState.errors.city)} aria-describedby={describedBy("city", form.formState.errors.city?.message)} {...form.register("city")} />
              </Field>
              <Field label="State or region" htmlFor="region" error={form.formState.errors.region?.message}>
                <input id="region" autoComplete="address-level1" className={inputClass} aria-invalid={Boolean(form.formState.errors.region)} aria-describedby={describedBy("region", form.formState.errors.region?.message)} {...form.register("region")} />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Postal code" htmlFor="postalCode" error={form.formState.errors.postalCode?.message}>
                <input id="postalCode" autoComplete="postal-code" className={inputClass} aria-invalid={Boolean(form.formState.errors.postalCode)} aria-describedby={describedBy("postalCode", form.formState.errors.postalCode?.message)} {...form.register("postalCode")} />
              </Field>
              <Field label="Country" htmlFor="country" error={form.formState.errors.country?.message}>
                <select id="country" className={inputClass} {...form.register("country")}>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Phone" htmlFor="phone" error={form.formState.errors.phone?.message}>
              <input id="phone" autoComplete="tel" className={inputClass} aria-invalid={Boolean(form.formState.errors.phone)} aria-describedby={describedBy("phone", form.formState.errors.phone?.message)} {...form.register("phone")} />
            </Field>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" {...form.register("saveAddress")} />
              Save this address on this device
            </label>
          </section>
          <fieldset className="space-y-3">
            <legend className="text-lg font-medium">Delivery</legend>
            <DeliveryOption id="standard" value="standard" label="Standard" detail={`${formatMoney(STANDARD_SHIPPING_CENTS)}, or complimentary over ${formatMoney(FREE_SHIPPING_CENTS)}`} register={form.register} />
            <DeliveryOption id="express" value="express" label="Express" detail={`${formatMoney(EXPRESS_SHIPPING_CENTS)} flat rate`} register={form.register} />
          </fieldset>
          <fieldset className="space-y-3 border border-line p-4">
            <legend className="px-1 text-lg font-medium">Payment</legend>
            <p className="text-sm font-medium">Demo payment</p>
            <p className="text-sm leading-6 text-muted">No card number is requested or stored. Placing the order does not create a real charge.</p>
            <label className="flex items-start gap-2 text-sm" htmlFor="acknowledge">
              <input id="acknowledge" type="checkbox" className="mt-1" aria-invalid={Boolean(form.formState.errors.acknowledge)} aria-describedby={describedBy("acknowledge", form.formState.errors.acknowledge?.message)} {...form.register("acknowledge")} />
              <span>I understand this demo checkout will not charge a card or ship an order.</span>
            </label>
            {form.formState.errors.acknowledge ? <p id="acknowledge-error" className="text-sm text-danger">{form.formState.errors.acknowledge.message}</p> : null}
          </fieldset>
          {serverError ? <p className="text-sm text-danger" role="alert">{serverError}</p> : null}
          <Button type="submit" disabled={form.formState.isSubmitting || blocked}>
            {form.formState.isSubmitting ? "Placing order…" : "Place demo order"}
          </Button>
        </div>
        <aside className="h-fit space-y-5 border border-line p-5">
          <h2 className="text-base font-medium">Order summary</h2>
          <ul className="space-y-3 text-sm">
            {lines.map((line) => (
              <li key={line.variantId} className="flex justify-between gap-3">
                <span>
                  {line.product?.name ?? "Unavailable"}
                  {line.variant ? <span className="block text-xs text-muted">{line.variant.color} / {line.variant.size} · {line.quantity}</span> : null}
                  {line.issue ? <span className="block text-xs text-danger">{line.issue}</span> : null}
                </span>
                <span className="tabular-nums">{formatMoney(line.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <DiscountField message={summary.discountMessage} />
          <Totals summary={summary} shippingLabel={method === "express" ? "Express shipping" : "Standard shipping"} />
          <Link href="/cart" className={`${buttonClass("ghost")} w-full`}>
            Edit cart
          </Link>
        </aside>
      </form>
    </Container>
  );
}

function DeliveryOption({
  id,
  value,
  label,
  detail,
  register,
}: {
  id: string;
  value: ShippingMethod;
  label: string;
  detail: string;
  register: ReturnType<typeof useForm<CheckoutInput>>["register"];
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 border border-line p-3">
      <input id={id} type="radio" value={value} className="mt-1" {...register("shippingMethod")} />
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-sm text-muted">{detail}</span>
      </span>
    </label>
  );
}
