# Faberland website

The 3D site and the parts behind it: messages, sign-in, renting a space, the tester download, the team inbox and the AI connection.

    npm install
    npm run build
    npm start          # the site
    npm test           # checks everything behind the pages, with stand-ins for Supabase and Stripe (needs redis-server)

## Settings in Vercel

Set these yourself in Vercel, never in a file. A part whose settings are missing says "not open yet" and the rest keeps working.

| Setting | Opens | Notes |
| --- | --- | --- |
| `REDIS_URL` | messages, rentals, try limits | The one the site already uses. |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | accounts | From the Faberland project in Supabase. The "Magic Link" and "Confirm signup" email templates must contain `{{ .Token }}`, or people get no code. |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | rentals | Stripe must send `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `checkout.session.expired` to `/api/webhooks/stripe`. |
| `RENTALS_LIVE` | real card payments | Leave it out while testing. With a live Stripe key, rentals stay closed until this is `yes`. |
| `TESTER_PASSWORD`, `TESTER_BUILD_URL` | tester download | Password of 10 characters or more; https address of the file. |
| `INBOX_PASSWORD` | `/inbox` | Password of 12 characters or more. |

## Where things are

- `public/js/content.js`: every word on the pages, the 48 spaces, their prices and the rental lengths. The server charges from this same table.
- `public/js/main.js`: pages and camera. `live.js`: forms, sign-in and rentals. `clouds.js`, `egg.js`, `world.js`, `splats.js`, `stage.js`: the 3D scene.
- `lib/shell.html`, `lib/pages.ts`: each page as plain HTML for search engines, made at build time.
- `app/`, `lib/`: the server.

## How renting works

A signed-in person picks a space on the map and pays once for 30, 90 or 365 days on Stripe's page. The space is kept for them for about half an hour while they pay. The server sets the price, asks Stripe whether it was paid, and counts each payment once. A rental belongs to the account, not to a crypto wallet, and does not renew by itself. If two people ever pay for the same space, the first keeps it and `/inbox` lists the other payment for a refund. Rentals from the earlier site stay marked as taken until they end.

The older `*_SETUP.md`, `RENTAL_PROCESS_DOCUMENTATION.md`, `STRIPE_CUSTOMIZATION.md` and `SECURITY_AUDIT_REPORT.md` describe the site before this version.
