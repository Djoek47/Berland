# Property as NFTs

Test network only, like the market. `db/005_nfts.sql` is in the live database since Dec 27, 2026: don't run it there again. Off until `NFTS_OPEN` is `yes`.

## The rule
A piece of property (weapon, car, clothing, key, furniture, place, chest) is one NFT, and **the NFT says whose it is**. The database follows. Things that only count (coins, ammo, materials) stay numbers in the database.

At any moment exactly one of the two decides, and `faberland_unique_items.nft_state` says which: `none` or `making` is the database, `made` is Solana.

- **It can't be sold twice.** The NFT and the money cross in one Solana payment. If the seller sold it elsewhere a second before, Solana refuses the whole payment and the buyer keeps their money.
- **It can't be kept after a sale.** A host's check, the inventory and every sale look at Solana. What left the wallet leaves the game: at once when the player loads their things, within about a minute in a world they are in.
- **It can't be made twice.** The address of an NFT follows from the thing's own id, so a second try lands on the same NFT.
- **An old answer never wins.** Every answer from Solana carries its slot, and an older one changes nothing.

## The kind of NFT
Metaplex Core, one collection called Faberland. No program of our own. `lib/core.ts` writes the bytes, `lib/nft.ts` holds the rules.
We hold **no power over a player's property**: Faberland can write its record, but can't move or destroy it. Two exceptions, both visible on the NFT:
- **For sale.** The owner's wallet lets us hand over that one NFT. Solana drops the permission when it moves, and we give it back when the listing comes down.
- **Tied to one person** (`tradable` false, such as a badge). It can't leave its owner, and Faberland can take it back.

## Storage, both ways
1. **The NFT holds the thing's own record**: `sku`, `kind`, and `state` (paint, parts). Written when it is made, then again once a change has been left alone for two minutes. Over 500 bytes, the NFT holds the sha256 and `/api/nft/<id>` the text. Who owned it is Solana's own history, and `faberland_history` keeps ours.
2. **One NFT holds others.** `faberland_items.room` says how many. *Lay* puts a thing in a chest in the game: instant, free, and it stays its own NFT in the wallet. *Pack* moves its NFT inside the chest's NFT, with one yes from the wallet for up to six things. Whoever owns the chest then owns what is packed in it, also after a sale on another website. A chest doesn't fit in a chest.

The seller can empty a chest until the last moment. On our market the payment is checked against what is really in it just before we sign. On another website, the buyer has to look for themselves.

## Settings
| Name | What |
| --- | --- |
| `NFTS_OPEN` | `yes` turns it on |
| `NFT_DAILY_MAX` | New NFTs in a day at most, 300 if left out. The rest wait until the next day and work meanwhile |

The cost wallet (`SOLANA_FEE_KEY`) makes the collection by itself the first time, and pays for every NFT. **That key is the maker of the collection. Don't replace it without first handing the collection to the new one.**

One NFT costs about 0.0024 SOL: Metaplex's fee of 0.0015 and about 0.0009 in deposit. That was about $0.15 on Dec 27, 2026. A sale or a move costs a hundredth of a cent or two.

## Routes
| Call | Answer |
| --- | --- |
| `GET /api/inventory` | as before, plus `asOf` (when Solana last answered), `waiting` (won before there was a wallet) and, on each one-off thing, `nft`, `room`, `inside` (packed in), `laidIn` (lying in) |
| `POST /api/market/listings` with `itemId` | the listing with `status: "waiting"` and `approve`, the page where the seller's wallet says yes. Then it is `open` |
| `POST /api/nfts` `{do: "send", itemId, to}` `{do: "pack" or "unpack", items, in}` | `{id, kind, status, title, text, wallet, until, approve}`. `to` is a player's id or a Solana address |
| `GET /api/nfts/<id>` | the same, with `status` `open`, `done` or `ended`. No sign-in |
| `POST /api/nfts/<id>/sign` | used by the page |
| `PUT /api/inventory/lay` `{itemId, in}` | the whole inventory. `in: null` takes it out |
| `POST /api/pass/verify` `{ticket, places: [ids]}` | as before, plus `doors: {<id>: {open, why}}` |
| `GET` and `PUT /api/places/<id>` | who may enter: `{kind: "public" / "guest" / "blocked" / "renter" / "key" / "collection", player?, sku?, collection?, until?, on?}`. Owner only |
| `GET /api/nft/<id>` | what wallets and marketplaces show |

New refusals: `in-wallet`, `not-ready`, `packed`, `no-room`, `rented`, `changed`, `done` (409).

## Doors
In this order: the owner, whoever rents, then nobody who is blocked, then everybody if it is public, guests, and holders of a key. A key is one of our items, or any NFT of a Metaplex Core collection the owner names. When a place is sold the guest list is cleared and the renter stays until their last day.

A rental is a right with an end date in our database, not an NFT. The place's NFT stays with its owner. The 48 spaces rented on the website with Stripe still live in Redis by email: not connected to this yet.

## When Solana is slow or down
People keep playing with the last answer, and `asOf` says how old it is. New things are usable at once and get their NFT later. Nothing changes hands until Solana is back.

## Royalties
The collection asks 5% of a resale on other marketplaces, for the treasury. Core only announces it: the marketplace decides whether to pay, and several let the buyer choose. On our own market our part is in the payment itself, so it is always paid. There is a stricter setting that allows only listed programs to move the NFT; it is not used, because it also limits what owners can do with their own things.

## Tests
`MPL_CORE=/path/to/mpl_core.so node test/nft.mjs`, on the real Solana engine with Metaplex's real program. The program file is not in this repository: it is in the published `metaboss` 0.49.0 crate, under `tests/fixtures/programs` (sha256 `bbb1924a...ed7fea42`), or `solana program dump CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d mpl_core.so`.
Not done: the public test network, a real Phantom, Solflare or email wallet, another marketplace, an outside review.

## Not built
- A direct swap between two players of things that are NFTs. They can sell or send. Swaps of coins and other numbers work as before.
- Old-style NFTs (not Metaplex Core) as a key.
- A share of resales for a design's creator.
- Solana telling us about changes by itself. We ask, which is fine for the test and the first players. Before many people play at once, use the node's webhooks.
- For real money: a separate wallet for making NFTs, so that the cost wallet can be replaced freely.
