# Helio

Helio is a demonstration electronics store for phones, computers, tablets, audio, wearables, and accessories. It is built with Next.js, TypeScript, and Tailwind CSS. There is no database. The catalog lives in code. The cart, wishlist, profile, addresses, and demo orders stay in this browser.

Checkout is a demo. It does not collect card details, charge a payment method, or ship an order.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional environment variable, also listed in `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — public site URL used for metadata and the sitemap. Defaults to `http://localhost:3000`.

## What works

- Shop, category pages, search suggestions, filters, and sorting. Filter state is kept in the URL.
- Product pages with color and configuration selection, image preview, and related devices.
- Cart, wishlist, and a discount code: `WELCOME10` takes 10% off subtotals of $75 or more.
- Standard shipping is $8, or complimentary at $150 after discount. Express is $18.
- Demo checkout recalculates the total on the server from the catalog. The browser cannot submit its own total.
- Orders, addresses, and profile details are saved on this device.

## Not connected

- No database, customer accounts, or password reset.
- No payment provider. Do not enter card numbers.
- No email delivery for the newsletter or contact form.
- No admin dashboard. Sample stock does not change after an order.
