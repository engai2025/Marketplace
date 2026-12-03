"use client";

import { AccountNav } from "@/components/account/account-nav";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Dialog } from "@/components/ui/dialog";
import { describedBy, Field, inputClass } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { useHydrated, useStore } from "@/lib/store";
import { countries } from "@/lib/types";
import { addressSchema, type AddressInput } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function AddressBook() {
  const hydrated = useHydrated();
  const addresses = useStore((state) => state.addresses);
  const saveAddress = useStore((state) => state.saveAddress);
  const removeAddress = useStore((state) => state.removeAddress);
  const [editing, setEditing] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const form = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: { fullName: "", line1: "", line2: "", city: "", region: "", postalCode: "", country: "United States", phone: "" },
  });

  function edit(id: string) {
    const address = addresses.find((item) => item.id === id);
    if (!address) return;
    setEditing(id);
    form.reset(address);
  }

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-medium tracking-tight">Addresses</h1>
      <p className="mt-3 text-sm text-muted">Saved only in this browser.</p>
      <div className="mt-8">
        <AccountNav />
      </div>
      {!hydrated ? (
        <div className="h-32 bg-mist" />
      ) : (
        <div className="grid gap-10 lg:grid-cols-2">
          <ul className="space-y-3">
            {addresses.length === 0 ? <li className="text-sm text-muted">No saved addresses yet.</li> : null}
            {addresses.map((address) => (
              <li key={address.id} className="border border-line p-4 text-sm">
                <p className="font-medium">{address.fullName}{address.isDefault ? " · Default" : ""}</p>
                <p className="mt-1 text-muted">
                  {address.line1}
                  {address.line2 ? `, ${address.line2}` : ""}, {address.city}, {address.region} {address.postalCode}, {address.country}
                </p>
                <div className="mt-3 flex gap-3">
                  <button type="button" className="underline-offset-4 hover:underline" onClick={() => edit(address.id)}>
                    Edit
                  </button>
                  {!address.isDefault ? (
                    <button type="button" className="underline-offset-4 hover:underline" onClick={() => saveAddress({ ...address, isDefault: true })}>
                      Make default
                    </button>
                  ) : null}
                  <button type="button" className="text-danger underline-offset-4 hover:underline" onClick={() => setPendingDelete(address.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <form
            className="space-y-4"
            noValidate
            onSubmit={form.handleSubmit((values) => {
              saveAddress({
                ...values,
                id: editing ?? undefined,
                isDefault: editing ? addresses.find((item) => item.id === editing)?.isDefault : undefined,
              });
              toast(editing ? "Address updated." : "Address saved on this device.");
              setEditing(null);
              form.reset({ fullName: "", line1: "", line2: "", city: "", region: "", postalCode: "", country: "United States", phone: "" });
            })}
          >
            <h2 className="text-lg font-medium">{editing ? "Edit address" : "Add an address"}</h2>
            <Field label="Full name" htmlFor="addr-name" error={form.formState.errors.fullName?.message}>
              <input id="addr-name" className={inputClass} aria-invalid={Boolean(form.formState.errors.fullName)} aria-describedby={describedBy("addr-name", form.formState.errors.fullName?.message)} {...form.register("fullName")} />
            </Field>
            <Field label="Address" htmlFor="addr-line1" error={form.formState.errors.line1?.message}>
              <input id="addr-line1" className={inputClass} aria-invalid={Boolean(form.formState.errors.line1)} aria-describedby={describedBy("addr-line1", form.formState.errors.line1?.message)} {...form.register("line1")} />
            </Field>
            <Field label="Apartment (optional)" htmlFor="addr-line2">
              <input id="addr-line2" className={inputClass} {...form.register("line2")} />
            </Field>
            <Field label="City" htmlFor="addr-city" error={form.formState.errors.city?.message}>
              <input id="addr-city" className={inputClass} aria-invalid={Boolean(form.formState.errors.city)} aria-describedby={describedBy("addr-city", form.formState.errors.city?.message)} {...form.register("city")} />
            </Field>
            <Field label="State or region" htmlFor="addr-region" error={form.formState.errors.region?.message}>
              <input id="addr-region" className={inputClass} aria-invalid={Boolean(form.formState.errors.region)} aria-describedby={describedBy("addr-region", form.formState.errors.region?.message)} {...form.register("region")} />
            </Field>
            <Field label="Postal code" htmlFor="addr-postal" error={form.formState.errors.postalCode?.message}>
              <input id="addr-postal" className={inputClass} aria-invalid={Boolean(form.formState.errors.postalCode)} aria-describedby={describedBy("addr-postal", form.formState.errors.postalCode?.message)} {...form.register("postalCode")} />
            </Field>
            <Field label="Country" htmlFor="addr-country">
              <select id="addr-country" className={inputClass} {...form.register("country")}>
                {countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </Field>
            <Field label="Phone" htmlFor="addr-phone" error={form.formState.errors.phone?.message}>
              <input id="addr-phone" className={inputClass} aria-invalid={Boolean(form.formState.errors.phone)} aria-describedby={describedBy("addr-phone", form.formState.errors.phone?.message)} {...form.register("phone")} />
            </Field>
            <div className="flex gap-3">
              <Button type="submit">{editing ? "Update address" : "Save address"}</Button>
              {editing ? (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEditing(null);
                    form.reset({ fullName: "", line1: "", line2: "", city: "", region: "", postalCode: "", country: "United States", phone: "" });
                  }}
                >
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>
        </div>
      )}
      <Dialog open={Boolean(pendingDelete)} onClose={() => setPendingDelete(null)} title="Delete this address?">
        <p className="text-sm text-muted">It will be removed from this browser.</p>
        <div className="mt-6 flex gap-3">
          <Button
            variant="danger"
            onClick={() => {
              if (pendingDelete) removeAddress(pendingDelete);
              setPendingDelete(null);
              toast("Address deleted.");
            }}
          >
            Delete
          </Button>
          <Button variant="secondary" onClick={() => setPendingDelete(null)}>
            Keep
          </Button>
        </div>
      </Dialog>
    </Container>
  );
}
