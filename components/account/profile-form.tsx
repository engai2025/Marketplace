"use client";

import { AccountNav } from "@/components/account/account-nav";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { describedBy, Field, inputClass } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { useHydrated, useStore } from "@/lib/store";
import { profileSchema, type ProfileInput } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export function ProfileForm() {
  const hydrated = useHydrated();
  const profile = useStore((state) => state.profile);
  const saveProfile = useStore((state) => state.saveProfile);
  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });

  useEffect(() => {
    if (hydrated) form.reset(profile);
  }, [form, hydrated, profile]);

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-medium tracking-tight">Account</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Profile, addresses, wishlist, and orders are saved in this browser. There is no password and no account server.
      </p>
      <div className="mt-8">
        <AccountNav />
      </div>
      <form
        className="max-w-lg space-y-4"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          saveProfile(values);
          toast("Profile saved on this device.");
        })}
      >
        <Field label="Name" htmlFor="profile-name" error={form.formState.errors.name?.message}>
          <input id="profile-name" className={inputClass} aria-invalid={Boolean(form.formState.errors.name)} aria-describedby={describedBy("profile-name", form.formState.errors.name?.message)} {...form.register("name")} />
        </Field>
        <Field label="Email" htmlFor="profile-email" error={form.formState.errors.email?.message}>
          <input id="profile-email" type="email" className={inputClass} aria-invalid={Boolean(form.formState.errors.email)} aria-describedby={describedBy("profile-email", form.formState.errors.email?.message)} {...form.register("email")} />
        </Field>
        <Field label="Phone" htmlFor="profile-phone" error={form.formState.errors.phone?.message}>
          <input id="profile-phone" className={inputClass} aria-invalid={Boolean(form.formState.errors.phone)} aria-describedby={describedBy("profile-phone", form.formState.errors.phone?.message)} {...form.register("phone")} />
        </Field>
        <Button type="submit">Save profile</Button>
      </form>
    </Container>
  );
}
