# Advert panels: what the website keeps and what the game calls

The look and the behaviour of a panel are in `faberland/ads` (README.md, PROMPT_ad_panels.md, PRICES_AND_CHECK.md). This is the website side.
Nothing is published and no money is taken: a price is a record of what was agreed.

## Setting it up
1. Run `db/006_adverts.sql` once in Supabase's SQL editor, after 001 and 002. It makes the tables, the ten places and the launch prices.
2. The routes need `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`. The owner's page also needs `INBOX_PASSWORD`. Counts need `GAME_SERVER_API_KEY`.
   Reports from players need everything accounts need (see the README).
3. Prices are in the table `faberland_ad_prices`, in cents. Change them there in the SQL editor. The page and new adverts follow at once.

## The owner's page: `/adverts`
Same password as `/inbox`, with its own 12-hour pass.
- **Waiting for your check:** each advert or change that was sent, with its picture, where its door leads, its dates and its price. Approve only after ticking the nine checks. Send it back with one sentence. The name in "Checked by" is saved with the decision.
- **The ten panels today:** what each one shows and what comes next. An empty panel shows its blue side, lights off.
- **All adverts:** status, dates, daily looks, peeks and visits for the last 14 days, totals against the target of 3,000 looks a week, reports. Hide one at once, show it again, or send a new picture, store or product for a check.
- **Add an advert:** for a brand you agreed with, or one of Faberland's own stores. Ours are free and give way to any paid advert on the same days.

How an advert moves: sent → sent back or approved → live on its first day → ended. A change to one that is up waits for a check while the approved version stays up. Three reports from different players, or the owner, hide it. Showing it again clears the reports.
3,000 looks a week is a target, not a promise: an advert ends on its last day, with no extra weeks and no credit. `db/006_adverts.sql` follows this. Where it was run before December 31, 2026, run `db/007_advert_target.sql` once too.

## What the game calls
Base address: the website, https. JSON. Every refusal is `{"error": code}`.

| Call | Needs | Answer |
| --- | --- | --- |
| `GET /api/ads/panels` | nothing | `{panels: [{id, egg, place, size: walk/drive/fly, at: [x,y,z], turn, scale, opening, state: "approved" or "empty", advert}]}`. `advert` is null or `{id, picture, kind: picture/clip, store, destination, product, light, until, own}` |
| `POST /api/ads/counts` `{batch, lines: [{advert, looks, peeks, visits}]}` | game server key | `{ok, repeated, unknown}` |
| `POST /api/ads/report` `{advert}` | the player's pass | `{ok, hidden}` |

- **Panels:** read when a world loads and every 5 minutes. It may be up to 30 seconds old. Use `state` for the first two states in the README. "Someone heading for it", "store ready" and "store closed or missing" are the game's own: the website doesn't know whether a store is loaded or open. `light` null means the warm (1, 0.62, 0.22). `store` is the text on the plate. `destination` is where the door leads, as the owner typed it. `id` of a panel matches the places in `panels.json`: hub-plaza-1, hub-sky-1, hub-ring-road, hub-plaza-2, hub-plaza-3, hub-sky-2, hub-sky-3, desert-billboard-1 to 3.
- **Counts:** the game server counts as PRICES_AND_CHECK.md says (1 second in view, at least 1.5% of the view, no more than 55 degrees to the side, at least half visible, the same player once every 10 minutes), keeps who it already counted only in its own memory for those 10 minutes, and sends totals every few minutes. `batch` is letters, digits and `_ . : -`, 80 at most, new for each batch and the same when sending it again: a batch is counted once. Up to 200 lines. A line that names a player is refused. Totals are added to today, Toronto time. `unknown` lists adverts the website doesn't know.
- **Reports:** the menu that exists, or "Report this advert" when pointing at a panel. 404 `unknown-advert`, 401 `login`, 429 `wait`. When `hidden` is true, read the panels again.
- 503 `closed` or `down`: keep the last panels you had, and send the same batch again later.

## Tests
`npm run test:ads` runs three files that need Postgres on the computer and nothing from npm:
`test/adverts-db.mjs` (the database, with fixed dates), `test/adverts-core.mjs` (the rules and the page) and `test/adverts-routes.mjs` (the routes themselves, in Node, with test/fake.mjs in place of Supabase).
