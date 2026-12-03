"use client";

import { Button } from "@/components/ui/button";
import { describedBy, Field, inputClass, textAreaClass } from "@/components/ui/field";
import { contactSchema, type ContactInput } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function ContactForm() {
  const [done, setDone] = useState(false);
  const form = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  if (done) {
    return (
      <p className="border border-line bg-mist px-4 py-4 text-sm" role="status">
        The message was checked, but it was not sent. This demo has no support inbox.
      </p>
    );
  }

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={form.handleSubmit(() => {
        setDone(true);
      })}
    >
      <Field label="Name" htmlFor="contact-name" error={form.formState.errors.name?.message}>
        <input id="contact-name" className={inputClass} aria-invalid={Boolean(form.formState.errors.name)} aria-describedby={describedBy("contact-name", form.formState.errors.name?.message)} {...form.register("name")} />
      </Field>
      <Field label="Email" htmlFor="contact-email" error={form.formState.errors.email?.message}>
        <input id="contact-email" type="email" className={inputClass} aria-invalid={Boolean(form.formState.errors.email)} aria-describedby={describedBy("contact-email", form.formState.errors.email?.message)} {...form.register("email")} />
      </Field>
      <Field label="Message" htmlFor="contact-message" error={form.formState.errors.message?.message}>
        <textarea id="contact-message" rows={5} className={textAreaClass()} aria-invalid={Boolean(form.formState.errors.message)} aria-describedby={describedBy("contact-message", form.formState.errors.message?.message)} {...form.register("message")} />
      </Field>
      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Checking…" : "Submit message"}
      </Button>
    </form>
  );
}
