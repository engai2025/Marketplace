export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch {
    return "http://localhost:3000";
  }
}

export const site = {
  name: "Marketplace",
  description:
    "Marketplace is a demo electronics store for phones, computers, tablets, audio, wearables, and accessories. Checkout does not take payment.",
  get url() {
    return siteUrl();
  },
};
