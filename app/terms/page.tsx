import { ContentPage } from "@/components/content/content-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Marketplace demonstration store.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <ContentPage title="Terms" lede="Marketplace is a demonstration electronics store. Using checkout does not create a purchase contract.">
      <p>Catalog prices are sample prices. The discount code WELCOME10 is a real rule in this demo: 10% off when the subtotal is $75 or more. It does not create a payment.</p>
      <p>Demo orders show a total so the shopping flow can be reviewed. That total is not charged. Nothing is reserved, shipped, or refunded.</p>
      <p>Do not enter a real card number anywhere on this site. The checkout form does not have a field for one.</p>
    </ContentPage>
  );
}
