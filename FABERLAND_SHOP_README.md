# Faberland Shop: payments branch (claude/faberland-commerce)

Test branch. Nothing here is deployed or merged. Stripe test mode and the Base Sepolia test network only:
the shop's payment code refuses live Stripe keys and mainnet chains on purpose.

## What changed in the existing plot rentals
- **Price from the server:** `/api/create-checkout-session` now takes the price from `lib/plot-prices.ts`;
  a price sent by the browser is ignored. The checkout text no longer says "charged monthly"
  (it's one payment; nothing renews automatically).
- **Rental only after payment:** `/api/process-rental` (the dashboard's fallback) now asks Stripe whether the
  session was paid and reads the plot, wallet and term from the session. Each paid session is applied once,
  whether the webhook or the dashboard gets there first (`lib/processed-sessions.ts`), so a renewal can't
  be added twice.
- **Test and reset tools locked:** `middleware.ts` answers "not found" on the live site for
  `/api/reset-database`, `/api/debug-database`, `/api/persist-database`, the test routes, `/reset` and
  `/test-expiring`, unless the request carries `x-admin-token` = `ADMIN_TOKEN` (24+ characters).
  They still work on localhost.
- **No leaked emails:** `/api/database-status` returns only plot numbers and end dates, and
  `/api/user-plots` no longer returns the email saved with a rental.
- Renewals no longer prefill a fake email at Stripe.

## The cart (metaverse to website)
The cart belongs to the player's wallet. The game adds to it with the headset's pass; `/cart` shows the same
cart after the player signs in with that wallet (or approves the headset link on their phone), and refreshes
every few seconds. Prices are never stored in the cart.

| Route | Who | What |
| --- | --- | --- |
| `GET /api/cart` | game or site | lines, subtotal, and the player's paid orders |
| `POST /api/cart/items` `{sku, variant?, quantity?}` | game or site | add |
| `PUT /api/cart/items` `{sku, variant?, quantity, newVariant?}` | game or site | set quantity (0 removes), change size |
| `DELETE /api/cart` | game or site | empty |
| `POST /api/cart/checkout` `{shipping?}` | game or site | `{url}`: one Stripe test payment for the whole cart |
| `POST` / `DELETE /api/cart/session` | site | sign in with `{message, signature}` / sign out |

The game sends `Authorization: Bearer <pass>` (from `/api/link/poll`). The site uses an HttpOnly cookie.
Sign-in, link and cart need only `PASS_SECRET` and `REDIS_URL`; checkout needs the full list below.

For the seller side: the cart only knows SKUs, so anything added to the catalog can be put in a cart. An entry
may carry `"store"` so an in-world store can show only its own things.

## The shop pages
| Page / route | What it does |
| --- | --- |
| `/shop` | Everything for sale, from the catalog |
| `/shop/checkout?sku=…` | Merch (size, shipping address), skins and room access; pay by card, or USDC when `NEXT_PUBLIC_CRYPTO_CHECKOUT=on` |
| `/order/[id]` | Order status, tracking link when Printify ships |
| `/link?code=…` | Opened from the headset's QR code; the player signs a free message with their wallet and the headset is linked |
| `/api/catalog` | Public catalog (no Printify ids) |
| `/api/checkout/card`, `/api/checkout/crypto` | Server-priced checkout |
| `/api/webhooks/stripe-shop`, `/api/webhooks/printify` | Signed webhooks; Printify only gets an order after payment |
| `/api/auth/challenge`, `/api/link/start|approve|poll` | Wallet sign-in and headset link |
| `/api/pass/verify` | For the Unreal game server only (`X-Game-Server-Key`) |
| `/api/access?placeId=&wallet=` | Reads the access contract |
| `/api/orders/[id]` | Order status |
| `/api/cron/watch-chain` | Picks up crypto purchases (call every minute with `Authorization: Bearer CRON_SECRET`) |

The payment code is in `lib/commerce/` (same code and tests as `faberland-web3/commerce`).
Orders and sign-in codes are stored in Redis (`REDIS_URL`, already used by the site).

### Catalog on IPFS
Edit `lib/commerce/catalog.json`, or upload it to IPFS and set `CATALOG_CID` plus `CATALOG_SHA256`
(the file's SHA-256). A catalog whose bytes don't match is refused. Fill the real Printify
`productId` and `variantIds` before selling merch.

### Environment (Vercel, test values)
```
PUBLIC_BASE_URL=https://<preview-or-site>
CHAIN_ID=84532
RPC_URL=https://sepolia.base.org
PLACES_ADDRESS= ITEMS_ADDRESS= ACCESS_ADDRESS= CHECKOUT_ADDRESS= USDC_ADDRESS=
SERVICE_PRIVATE_KEY=            # testnet-only wallet holding the minter/quote-signer roles
STRIPE_SECRET_KEY=sk_test_...   # already set for the rentals
STRIPE_SHOP_WEBHOOK_SECRET=whsec_...   # webhook to /api/webhooks/stripe-shop
PRINTIFY_API_TOKEN= PRINTIFY_SHOP_ID= PRINTIFY_WEBHOOK_SECRET=
PRINTIFY_SEND_TO_PRODUCTION=false
PASS_SECRET=                    # openssl rand -hex 32
GAME_SERVER_API_KEY=            # same value as FABERLAND_GAME_SERVER_KEY on the Unreal server
ADMIN_TOKEN=                    # for the locked test/reset tools
CRON_SECRET=
NEXT_PUBLIC_CRYPTO_CHECKOUT=off # "on" to show the USDC button
NEXT_PUBLIC_CHECKOUT_ADDRESS= NEXT_PUBLIC_USDC_ADDRESS=
CATALOG_CID= CATALOG_SHA256= IPFS_GATEWAY_URL=https://ipfs.io
```

### Checked
- `next build` passes; `tsc` is clean.
- Locally: the reset route and `/reset` return 404 without the admin token and work with it; `/shop`,
  `/shop/checkout`, `/link` and `/api/catalog` load; `process-rental` refuses requests without a paid session.
- Not checked: a real Stripe test payment, Printify, Redis and the chain together (they need your test keys).

### Before going live
Your yes, live Stripe keys (and changing the test-only guard in `lib/commerce/config.ts`), tax setup,
a refund policy page, and an outside review of the contracts before real crypto.
`package-lock.json` was updated for `viem`; `pnpm-lock.yaml` and `yarn.lock` were left as they were.
