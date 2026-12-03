import { ContentPage } from "@/components/content/content-page";
import { formatMoney } from "@/lib/money";
import { EXPRESS_SHIPPING_CENTS, FREE_SHIPPING_CENTS, STANDARD_SHIPPING_CENTS } from "@/lib/pricing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping",
  description: "Demo shipping rates for Marketplace checkout.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <ContentPage title="Shipping" lede="Shipping prices at checkout are flat demo rates. They are not live carrier quotes, and demo orders are not shipped.">
      <p>Standard delivery is {formatMoney(STANDARD_SHIPPING_CENTS)}. It is complimentary when the total after any valid discount reaches {formatMoney(FREE_SHIPPING_CENTS)}.</p>
      <p>Express delivery is {formatMoney(EXPRESS_SHIPPING_CENTS)} and does not become complimentary.</p>
      <p>The checkout form accepts addresses in the United States, Canada, and the United Kingdom. Tax is not calculated.</p>
      <p>Because this is a demo, a placed order stays on this device and is not handed to a carrier.</p>
    </ContentPage>
  );
}
