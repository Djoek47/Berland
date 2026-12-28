# Faberland website

The 3D site and the parts behind it: messages, sign-in, renting a space, the clothing shop, the tester download, the team inbox and the AI connection.

    npm install
    npm run build
    npm start          # the site
    npm test           # checks everything behind the pages, with stand-ins for Supabase, Stripe and Printify (needs redis-server, and Postgres for accounts and inventory)
    SHOP=live npm test # the shop again, as it behaves with real cards

## Settings in Vercel

Set these yourself in Vercel, never in a file. A part whose settings are missing says "not open yet" and the rest keeps working.

| Setting | Opens | Notes |
| --- | --- | --- |
| `REDIS_URL` | messages, rentals, try limits | The one the site already uses. |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | accounts | From the Faberland project in Supabase. The "Magic Link" and "Confirm signup" email templates must contain `{{ .Token }}`, or people get no code. |
| `SUPABASE_SERVICE_KEY` | things people own | The secret key of the same Supabase project. It can read everything there, so it goes in Vercel and nowhere else. |
| `PASS_SECRET` | connecting the game | Any random text of 32 characters or more. Changing it disconnects every headset. |
| `GAME_SERVER_API_KEY` | rewards given by your own game server | Random text of 32 characters or more. The server has the same one in its environment as `FABERLAND_GAME_SERVER_KEY`. |
| `GAME_REWARD_SKUS` | which rewards the game may give or take | Item codes with commas. Without it, none. |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | rentals and the shop | Stripe must send `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`, `charge.refunded` and `charge.dispute.created` to `/api/webhooks/stripe`. |
| `RENTALS_LIVE` | real card payments | Leave it out while testing. With a live Stripe key, rentals stay closed until this is `yes`. |
| `PRINTIFY_API_TOKEN`, `PRINTIFY_SHOP_ID` | the clothing shop | See "How the clothing shop works". The token runs out after a year. |
| `PRINTIFY_WEBHOOK_SECRET` | parcel news from Printify | Any long password you make up, 16 characters or more. Then press "Have Printify send updates here" in `/inbox` once. |
| `PRINTIFY_SEND_TO_PRODUCTION` | printing without your approval | Leave it out to approve each order in Printify yourself. `yes` sends paid orders to print at once. |
| `SHOP_LIVE` | real card payments for clothing | Leave it out while testing. With a live Stripe key, buying stays closed until this is `yes`. |
| `SHOP_COUNTRIES` | where you send | Two-letter codes with commas. `CA,US` without it. |
| `TESTER_PASSWORD`, `TESTER_BUILD_URL` | tester download | Password of 10 characters or more; https address of the file. |
| `INBOX_PASSWORD` | `/inbox` | Password of 12 characters or more. |

## Where things are

- `public/js/content.js`: every word on the pages, the 48 spaces, their prices and the rental lengths. The server charges from this same table.
- `public/js/main.js`: pages and camera. `live.js`: forms, sign-in and rentals. `shop.js`: shop, cart and order page. `clouds.js`, `egg.js`, `world.js`, `splats.js`, `stage.js`: the 3D scene.
- What the 3D scene holds at once is decided in `plan()` in `universe.js`: the egg in front first, its neighbours next, and older ones are let go (`HOLD`). `unpack.js` opens the files in a worker. `img/skin/` has each egg's own design as a small picture, shown until its modelled shell arrives. After replacing anything in `data/` or `img/skin/`, change `PACK` in `world.js`, or browsers go on using the old file.
- `lib/shell.html`, `lib/pages.ts`: each page as plain HTML for search engines, made at build time.
- `app/`, `lib/`: the server. `player.ts`: who is playing. `exchange.ts`: exchanges. `db.ts`: the Faberland tables.
- `db/`: the tables and functions in Supabase. `docs/GAME_API.md`: what the game calls.

## How renting works

A signed-in person picks a space on the map and pays once for 30, 90 or 365 days on Stripe's page. The space is kept for them for about half an hour while they pay. The server sets the price, asks Stripe whether it was paid, and counts each payment once. A rental belongs to the account, not to a crypto wallet, and does not renew by itself. If two people ever pay for the same space, the first keeps it and `/inbox` lists the other payment for a refund. Rentals from the earlier site stay marked as taken until they end.

## How accounts and inventory work

The tables are in Supabase. `db/001_accounts_inventory.sql` is already there. `db/002_website_routes.sql` adds the functions these routes call and has to be run once. Only this server may call them. The routes stay closed until `REDIS_URL`, the three `SUPABASE_` settings and `PASS_SECRET` are all set.

A wallet owns everything, and an account can change its email. Someone without a wallet can sign in, connect a headset and walk around, but own nothing. Every gift, removal and exchange is one step in the database with its own id, so asking twice never counts twice, and it is written in a history that cannot be changed. What the game calls is in `docs/GAME_API.md`.

**Still to come: proving a wallet.** `lib/wallet.ts` says what that part must do. Until it is there, nobody can link a wallet, so nobody can own anything. The older cart (`claude/faberland-stores-cart`) can recognise players with `playerFrom` from `lib/player.ts`, and should keep each cart under `owned.id`. The passes are not the same as that branch's, and each refuses the other's.

## How the clothing shop works

1. In Printify: My stores, Add a new store, API. Then Account, Connections: make a personal access token with products, orders, webhooks, shops and catalog access. The shop number is in the answer of `GET https://api.printify.com/v1/shops.json`.
2. In that Printify store, set order approval to manual, and add a payment card. Printify charges that card for printing and delivery of every order.
3. Design the products there and set their prices. In `/inbox`, press "Show in shop" next to the ones to sell.

A buyer picks a piece and a country, and sees the price with delivery. They pay on Stripe's page and give the address there. Only when Stripe confirms the payment does the site place the order at Printify, once per payment. A test payment never reaches Printify. If Printify does not answer, the order stays "Paid, not at Printify yet", Stripe tries again for up to three days, and `/inbox` has a button to send it again without ordering twice. Refunds are made by hand in Stripe. The site keeps the pieces, the email and the country of an order, never the address.

The delivery price comes from Printify's own table for the country: the dearest first piece of each print shop, then the extra-piece price for the rest. Taxes are not worked out yet.

A second branch, `claude/faberland-stores-cart`, has a cart shared with the headset, tied to a crypto wallet. It is not part of this copy. Joining the two means giving that cart to an account in place of a wallet.

## Advert panels

The owner approves, sends back or hides adverts at `/adverts`, with the inbox password. The game reads what each panel shows and sends daily totals of looks, peeks and visits, never who. No money is taken. `db/006_adverts.sql` has to be run once. Everything is in `docs/ADVERTS.md`.

## Real footage of the worlds

Put the files in `public/media` and add one line per world to `FOOTAGE` at the top of `public/js/content.js`. That world's page then gets a "See the real place" button.

The older `*_SETUP.md`, `RENTAL_PROCESS_DOCUMENTATION.md`, `STRIPE_CUSTOMIZATION.md` and `SECURITY_AUDIT_REPORT.md` describe the site before this version.
