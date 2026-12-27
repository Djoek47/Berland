# Buying and selling with crypto

Test money only. The code refuses any Solana but the test network (`lib/solana.ts`), and opening it for real is the owner's decision.

## How it works
- **The things** stay in the inventory (`faberland_inventory`, `faberland_unique_items`). There is one list of who owns what, so a sale and the inventory can't disagree. **With NFTs on (NFTS.md), property is an NFT in the owner's wallet and that list follows it.**
- **The money** is USDC on Solana. One payment sends the seller's part to the seller and Faberland's part to Faberland, whole or not at all. Faberland never holds a player's money, and there is no Faberland program on Solana to break or to have reviewed.
- **The network cost** is paid by a small "cost wallet" on our server, so a player needs USDC and no SOL.

1. A seller lists a thing. They keep it and can use it, but can't move or repaint it (`faberland_market_sell`).
2. A buyer orders. The thing is held for ten minutes (`faberland_market_order`).
3. Their wallet signs the payment we made. We check every byte of meaning in what comes back, try it out on Solana, **write its number in the order**, and only then add our signature and send it.
4. Solana says the payment is final. In one database step the thing changes hands and the order is paid (`faberland_market_paid`).

Whatever breaks between 3 and 4, the order knows which payment to look for. No answer from Solana always means "wait", never "not paid". A payment counts as never made only when Solana refused it whole, or when its time (about half a minute) is over with room to spare and Solana still has not seen it.

## Settings in Vercel (Preview first)
| Name | What |
| --- | --- |
| `SOLANA_RPC_URL` | Address of a Solana **devnet** node, https. `https://api.devnet.solana.com` works for a few testers. |
| `SOLANA_FEE_KEY` | Secret key of the cost wallet, a new one used for nothing else. Mark it Sensitive. Test SOL: faucet.solana.com. |
| `MARKET_TREASURY` | The address where Faberland's money arrives. An address only, never its key. Must differ from the cost wallet. |
| `MARKET_FEE_PERCENT` | Faberland's part of a sale between players. 5 if left out. |
| `EMAIL_WALLET_PROJECT` | Project id from Coinbase's developer portal, for wallets made from an email address. Leave out to hide that choice. Add the site's address to the allowed domains there. |

The accounts settings (`SUPABASE_*`, `PASS_SECRET`, `REDIS_URL`) are needed too. The live database has 001, 002, `db/004_market.sql` and `db/005_nfts.sql` since Dec 27, 2026: don't run them there again. If `003_database_hardening.sql` is used, either order works: 004 sets its own rights.

Filling Faberland's own shelf (Supabase, SQL editor): `select faberland_market_stock(gen_random_uuid(), 'cap', 50, 4000000, 'devnet');` is 50 caps at 4 USDC. The price is in millionths.

## Routes
Prices are text in USDC, such as `"12.50"`. `P` needs the game's pass or the website's sign-in.

| Call | Answer |
| --- | --- |
| `GET /api/market?sku=&kind=&before=` | `{test, currency, feePercent, listings: [{id, sku, name, kind, itemId?, state, available, held, price, status, seller: {id, name} or null}], next}`. `null` is Faberland |
| `GET /api/market/mine` P | `{listings, orders}`; each order has `side`: `bought` or `sold` |
| `POST /api/market/listings` P `{id, sku, quantity?, itemId?, price}` | the listing. `id` is a fresh UUID; the same one again lists once |
| `POST /api/market/listings/<id>` P `{end: true}` | the listing, taken down |
| `POST /api/market/orders` P `{id, listing, quantity?}` | `{id, status, name, quantity, total, seller, wallet, until, pay}`. `pay` is the page to open or show as a QR code |
| `GET /api/market/orders/<id>` | the order. `status`: `reserved`, `sent`, `paid`, `ended`. Whoever has the id can look and pay, so a phone needs no sign-in |
| `POST /api/market/orders/<id>` P `{cancel: true}` | the order, let go |
| `POST /api/market/orders/<id>/pay` `{}` | `{transaction, blockhash, wallet, network}` for the wallet to sign |
| `POST /api/market/orders/<id>/pay` `{transaction, blockhash}` | the order, usually already `paid` |
| `POST /api/account/wallet/text` (website sign-in) `{wallet}` | `{id, text}` to sign |
| `POST /api/account/wallet` (website sign-in) `{id, signature}` | ties the wallet to the account |

Refusals, besides those in GAME_API.md: `sold-out`, `listed`, `too-many`, `price`, `first-sale` (a first sale is at least 1 USDC, because it pays for opening the seller's USDC account), `no-funds`, `seller-account`, `paying`, `paid` (409); `too-slow`, `expired` (410); `wrong-payment` (400); `refused` (502); `unknown-order` (404).

## What the team sees in /inbox
Money that came in without an order (sent by hand, another coin), orders paid but not delivered, and how much the cost wallet has left.

## Tests
`node test/market.mjs` runs all of it on this computer against a real Postgres and the real Solana engine (LiteSVM). It has not run on the public test network yet, and the email wallets have not been tried with Coinbase. Both need the settings above.

With NFTs on, `node test/nft.mjs` too: see NFTS.md.

## Before real money
1. The owner says yes, and the points in the owner's list are settled (tax, FINTRAC, terms).
2. Someone outside reviews `lib/solana.ts`, `lib/market.ts`, `lib/wallet.ts` and `db/004_market.sql`, and with NFTs `lib/core.ts`, `lib/nft.ts` and `db/005_nfts.sql`.
3. A full round on the public test network, with Phantom, Solflare and an email wallet, on a phone and from the headset.
4. Then in code, in one reviewed change: `NETWORK`, `GENESIS`, `USDC`, the wallet page's `CHAIN`, the receipt link, and `p_network`. Test listings and orders stay apart by themselves (`network`), but **things bought with test money stay in the inventory**: take them back first (history reason "Bought with test money"), or test on a separate Supabase project.
5. Two Solana nodes instead of one, a paid plan, and a daily look at `/inbox`.
