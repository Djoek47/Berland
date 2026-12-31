# Accounts and inventory: what the game calls

Base address: the website, https only (http only for localhost). JSON both ways. Every refusal is `{"error": code}`.

## Three kinds of proof
- **Pass**: the player's own device sends `Authorization: Bearer <pass>`. It lasts 12 hours. It never leaves that device: not to the host, not in a travel address, not in a log.
- **Ticket**: what a player gives the host when joining. It works once, within 2 minutes, and only says who they are and what they own.
- **Game server key**: header `X-Game-Server-Key`, only on the owner's own server, from the environment variable `FABERLAND_GAME_SERVER_KEY`. Never in the game, a build, a file in the project or a tester's computer.

`player.id` is the public id of a player. The host may share it with other players. The wallet is not shown to other players.

## Connecting a device
| Call | Answer |
| --- | --- |
| `POST /api/link/start` `{}` | `{deviceCode, userCode, expiresIn: 600}`. QR: `<site>/link?code=<userCode>` |
| `POST /api/link/poll` `{deviceCode}` every 3 s | `{status: "pending"}` or `{status: "ok", pass, wallet, player: {id, name}, canOwn}`; 410 `expired`: start again |

The player signs in on the website by email and types the code. `wallet` is `""` for someone with no wallet yet: that is a connected player who can walk around and own nothing, not a failure.

## With the pass
| Call | Answer |
| --- | --- |
| `GET /api/inventory` | `{player: {id, name}, wallet, canOwn, items: [{sku, name, kind, tradable, quantity, equipped, listed}], uniqueItems: [{itemId, sku, name, kind, tradable, equipped, state, listed}]}`. `listed` is how much of it is up for sale: it can be used, not moved or repainted |
| `PUT /api/inventory/equipped` `{sku, equipped}` or `{itemId, equipped}` | the whole inventory |
| `GET /api/inventory/history?before=<next>` | `{history: [{id, at, action: grant/remove/exchange, direction: in/out, sku, name, itemId, quantity, reason, with}], next}`, 50 at a time, newest first; `next` is null on the last page |
| `POST /api/pass/ticket` `{}` | `{ticket, expiresIn: 120}` |
| `POST /api/inventory/offers` `{id, to, give: [{sku, quantity, itemId?}], want: [...]}` | the offer. `id` is a fresh UUID, `to` the other `player.id`. Up to 10 lines a side; an empty `want` is a gift |
| `GET /api/inventory/offers/<id>` | `{id, status, mine, from, to, give, want, expiresAt}`; only the two players can see it |
| `POST /api/inventory/offers/<id>` `{accept}` | the offer. `true` only from the player it was made to, `false` from either |

Offer status: `open`, `accepted` (being done, or the last try got no answer: send accept again), `done`, `declined`, `failed`, `expired` (after 10 minutes). Each line shows the name and, for a one-off thing, its state, so show both sides in full before the yes.

## The cart, shared with the website
| Call | Answer |
| --- | --- |
| `GET /api/cart` | `{items: [{sku, variant, name, label, image, quantity, priceUsdCents, available}], count, subtotalUsdCents}` |
| `POST /api/cart/items` `{sku, variant, quantity?}` | adds, then the whole cart |
| `PUT /api/cart/items` `{sku, variant, quantity}` | sets how many, 0 takes it out |
| `DELETE /api/cart` | empties it |

`sku` is the piece's id and `variant` its size and colour, as `GET /api/shop` gives them; the variant's words ("Black / M") work too. A price sent along is ignored. 12 different pieces and 10 of each at most: then 409 `full`. The person pays on the website, at `<site>/cart`, signed in with the same email. The game never takes payment.

## The host
| Call | Needs | Answer |
| --- | --- | --- |
| `POST /api/pass/verify` `{ticket}` | nothing | the same shape as `GET /api/inventory`; 410 `expired`: ask the player's device for a new ticket |
| `POST /api/game/items` `{id, player, action: "grant" or "remove", sku, quantity?, itemId?, reason}` | server key | `{ok, repeated}` |
| `PUT /api/game/state` `{player, itemId, state}` | server key | `{ok}`; up to about 11 KB |

`id` names the event: letters, digits and `_ . : -`, 80 at most. The same id for the same player counts once, whatever happens. Use a fixed id (`enigma-brass-1`) for a reward that can be won once, a new one for each other event, and always the same one when trying again. The game can only give or take what `GAME_REWARD_SKUS` lists.

## Refusals
| Status | Codes | The game should |
| --- | --- | --- |
| 400 | `bad` | fix the request, not repeat it |
| 401 | `login` | show the connect screen, then try once more |
| 403 | `suspended`, `forbidden`, `not-a-reward`, `not-yours` | say so, not repeat it |
| 404 | `unknown-item`, `unknown-offer` | read again |
| 409 | `not-owned`, `no-wallet`, `other-no-wallet`, `not-tradable`, `id-used` | read the inventory again and say why |
| 410 | `expired` | start that step again |
| 429 | `wait` | wait; the count starts again after 15 minutes |
| 503 | `down`, `closed` | keep the last known inventory, read-only, and try later with the same id |

After no answer or a 503, a give, a removal or a yes may already have happened. Send the very same request again: it is never counted twice.

## Buying and selling
See MARKET.md. The game lists, orders, shows the `pay` address as a QR code and asks `GET /api/market/orders/<id>` until it says `paid` or `ended`. It never signs, never pays and never holds a key.

## NFTs
See NFTS.md. With NFTs on, a weapon, car, piece of clothing, key or place moves only when its owner's wallet says so: the game shows the `approve` address as a QR code and asks `GET /api/nfts/<id>` until it says `done` or `ended`. An offer between players with such a thing in it answers `in-wallet`.
