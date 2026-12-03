import { ContactForm } from "@/components/content/contact-form";
import { ContentPage } from "@/components/content/content-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact form for the Marketplace demo. Messages are not delivered.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <ContentPage title="Contact" lede="Send a note through the form to check that it validates. The message stays here and is not delivered to anyone.">
      <ContactForm />
    </ContentPage>
  );
}
