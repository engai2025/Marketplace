import { ContentPage } from "@/components/content/content-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns",
  description: "The stated Marketplace return window, and what this demo does not do.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <ContentPage title="Returns" lede="The stated policy is 30 days for unopened devices. This demo does not receive returns or send replacements.">
      <p>A normal store using this policy would accept unopened devices within 30 days of delivery. Opened or damaged devices would not qualify. Sale prices would still be eligible when the device was unopened.</p>
      <p>None of that can happen here. Checkout does not create a shipment, so there is nothing to send back and no refund to issue.</p>
    </ContentPage>
  );
}
