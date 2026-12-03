import { ContentPage } from "@/components/content/content-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How this demo store keeps information on your device.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <ContentPage title="Privacy" lede="This demo does not send your details to a server database.">
      <p>Your bag, wishlist, profile, addresses, newsletter email, and demo orders are stored in local storage in this browser. Clearing the site data removes them.</p>
      <p>The contact form checks the message in the browser and does not deliver it. Checkout does not ask for a card number.</p>
      <p>Product photographs are loaded from Unsplash. That request is made by your browser when an image is shown.</p>
    </ContentPage>
  );
}
