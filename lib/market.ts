// The market: things for sale, orders, and what happens between "pay" and "yours". The rules live in db/004_market.sql, the money in lib/solana.ts.
// The one idea: an order writes down its payment's number BEFORE that payment can leave. After that, whatever breaks, Solana is asked what became of that number.
import { Down, Refused, rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { Stop, type Owned } from "@/lib/player"
import { redis } from "@/lib/redis"
import { askToSell, giveBack, inPayment, nftsOpen, site, work } from "@/lib/nft"
import { type Opens, type Sale, NETWORK, costsLeft, feeAddress, hasDollars, outcome, prepare, readSigned, send, solanaOpen, strays, tryOut } from "@/lib/solana"

type Seller = { id: string; name: string } | null
export type Listing = { id: string; n: number; sku: string; name: string; kind: string; itemId: string | null; state: unknown; available: number; held: number; price: number; status: "waiting" | "open" | "ended"; seller: Seller; unique?: boolean; nft?: string | null; contents?: string[] }
export type Order = { id: string; status: "reserved" | "sent" | "paid" | "ended"; listing: string; buyer: string; seller: string | null; sellerName: string | null; sellerOpened: boolean; sku: string; name: string; kind: string; itemId: string | null; state: unknown; quantity: number; total: number; fee: number; tx: string | null; lastHeight: number | null; opens: boolean; until: string; paidAt: string | null; unique?: boolean; bound?: boolean; room?: number; nft?: string | null; nftState?: string | null; vault?: string | null; contents?: { itemId: string; name: string; nft: string }[] }

/** Faberland's part of a sale between players, in percent. 5 unless MARKET_FEE_PERCENT says otherwise. */
const feePercent = () => { const v = (process.env.MARKET_FEE_PERCENT ?? "").trim(), n = Number(v); return v && n >= 0 && n <= 50 ? n : 5 }
const open = () => { if (!solanaOpen()) throw new Stop("closed", 503) }
const DOLLAR = 1_000_000
const words = (v: unknown, max = 80) => (typeof v === "string" && v && v.length <= max ? v : null)
const whole = (v: unknown, max: number): number => { if (!Number.isInteger(v) || (v as number) < 1 || (v as number) > max) throw new Stop("bad", 400); return v as number }
/** "12.50" or 12.5 dollars to millionths. Whole cents only. */
function money(v: unknown): number {
  const m = /^(\d{1,5})(?:\.(\d{1,2}))?$/.exec(typeof v === "number" ? String(v) : typeof v === "string" ? v.trim() : ""), n = m ? Number(m[1]) * DOLLAR + Number((m[2] ?? "").padEnd(6, "0")) : 0
  if (n < DOLLAR / 10 || n > 10_000 * DOLLAR) throw new Stop("price", 400)
  return n
}
const usd = (n: number) => (n / DOLLAR).toFixed(2)
const id = (v: unknown) => { if (!isId(v)) throw new Stop("bad", 400); return v.toLowerCase() }

// ---------- looking
const shownListing = (l: Listing) => ({ id: l.id, sku: l.sku, name: l.name, kind: l.kind, ...(l.itemId ? { itemId: l.itemId } : {}), state: l.state, available: l.available, held: l.held, price: usd(l.price), status: l.status, seller: l.seller, ...(l.contents?.length ? { contents: l.contents } : {}), ...(l.nft ? { nft: l.nft } : {}) })
/** What anyone holding the order's address may see. No wallet of the seller, no name of the buyer. */
const shownOrder = (o: Order) => ({ id: o.id, status: o.status, sku: o.sku, name: o.name, kind: o.kind, ...(o.itemId ? { itemId: o.itemId } : {}), state: o.state, quantity: o.quantity, ...(o.contents?.length ? { contents: o.contents.map((c) => c.name) } : {}), ...(o.nft && o.status === "paid" ? { nft: o.nft } : {}), total: usd(o.total), currency: "USDC", test: NETWORK !== ("mainnet" as string), seller: o.seller ? o.sellerName || "A player" : "Faberland", wallet: o.buyer, until: o.until, pay: `${site()}/pay?order=${o.id}`, ...(o.tx && o.status === "paid" ? { receipt: `https://explorer.solana.com/tx/${o.tx}?cluster=devnet` } : {}) })

export async function shelf(q: URLSearchParams) {
  open(); await sweep()
  const before = Number(q.get("before")) || null, list = await rpc<Listing[]>("faberland_market_list", { p_network: NETWORK, p_sku: words(q.get("sku")), p_kind: words(q.get("kind")), p_before: before, p_limit: 40 })
  return { test: true, currency: "USDC", feePercent: feePercent(), listings: list.map(shownListing), next: list.length === 40 ? list[39].n : null }
}
export async function mine(me: Owned) {
  open(); await sweep()
  const r = await rpc<{ listings: Listing[]; orders: Order[] }>("faberland_market_mine", { p_account: me.id, p_network: NETWORK })
  return { listings: r.listings.map(shownListing), orders: r.orders.map((o) => ({ ...shownOrder(o), side: o.buyer === me.wallet ? "bought" : "sold", ...(o.buyer === me.wallet ? {} : { wallet: undefined, pay: undefined, youGot: usd(o.total - o.fee) }) })) }
}

// ---------- selling
export async function sell(me: Owned, b: Record<string, unknown>) {
  open()
  const sku = words(b.sku), price = money(b.price); if (!sku) throw new Stop("bad", 400)
  // A player's first sale opens their USDC account, which costs us about 5 cents. Our part of 1 USDC pays for that, so nobody can farm it.
  if (price < DOLLAR && me.wallet && !(await hasDollars(me.wallet))) throw new Stop("first-sale", 409)
  // An NFT is not for sale until its owner's own wallet says so: the answer has `approve`, the page where that happens.
  if (nftsOpen() && b.itemId !== undefined) {
    const item = id(b.itemId), l = await rpc<Listing>("faberland_nft_sell", { p_id: id(b.id), p_account: me.id, p_item: item, p_price: price, p_network: NETWORK })
    return { ...shownListing(l), ...(l.status === "waiting" ? { approve: (await askToSell(me, item, l.id, usd(l.price))).approve } : {}) }
  }
  return shownListing(await rpc<Listing>("faberland_market_sell", { p_id: id(b.id), p_account: me.id, p_sku: sku, p_quantity: whole(b.quantity ?? 1, 10_000), p_item: b.itemId === undefined ? null : id(b.itemId), p_price: price, p_network: NETWORK }))
}
export async function takeDown(me: Owned, listing: string) {
  open()
  const l = await rpc<Listing>("faberland_market_end", { p_listing: id(listing), p_account: me.id })
  if (l.nft && !l.held && nftsOpen()) try { await giveBack(l.nft) } catch (e) { if (!(e instanceof Down)) throw e }
  return shownListing(l)
}

// ---------- buying
export async function order(me: Owned, b: Record<string, unknown>) {
  open()
  return shownOrder(await rpc<Order>("faberland_market_order", { p_id: id(b.id), p_account: me.id, p_listing: id(b.listing), p_quantity: whole(b.quantity ?? 1, 10_000), p_fee_bps: Math.round(feePercent() * 100), p_network: NETWORK }))
}
export async function cancel(me: Owned, order: string) { open(); return shownOrder(await rpc<Order>("faberland_market_cancel", { p_order: id(order), p_account: me.id })) }

async function find(order: string): Promise<Order> {
  open()
  const o = await rpc<(Order & { network: string }) | null>("faberland_market_see", { p_order: id(order) })
  if (!o || o.network !== NETWORK) throw new Stop("unknown-order", 404)
  return o
}
const ISSUED = "faberland:pay:", late = (o: Order) => new Date(o.until).getTime() <= Date.now()

/** Finds out what became of a payment that has left, and finishes the order. Safe to call from anywhere, any number of times, at once. */
async function settle(o: Order): Promise<Order> {
  if (o.status !== "sent" || !o.tx || o.lastHeight === null) return o
  const { end, slot } = await outcome(o.tx, o.lastHeight)
  if (end === "waiting") { const wire = await (await redis()).get(`${ISSUED}wire:${o.tx}`); if (wire) await send(wire); return o }
  if (end === "never") return rpc<Order>("faberland_market_dead", { p_order: o.id, p_tx: o.tx })
  await rpc("faberland_market_paid", { p_order: o.id, p_tx: o.tx, ...(nftsOpen() ? { p_slot: slot } : {}) })
  return find(o.id)
}
/** Anyone with the order's address can look: the headset, the phone, the website. */
export async function look(order: string) {
  const o = await find(order)
  // Solana not answering is not the buyer's problem: the order simply still says "sent". Neither is our own list refusing a paid delivery: the team sees that one.
  try { return shownOrder(await settle(o)) } catch (e) { if (e instanceof Refused) console.error("Market: paid but not delivered:", o.id, e.message); if (e instanceof Down || e instanceof Refused) return shownOrder(o); throw e }
}

/** The money, and the NFT that changes hands with it. */
const sale = async (o: Order): Promise<Sale> => ({ id: o.id, buyer: o.buyer, seller: o.seller, total: o.total, fee: o.fee, thing: await inPayment(o) })

/** The payment for the buyer's wallet to sign. Ask right before showing it: Solana lets it live for about half a minute. */
export async function start(order: string) {
  const o = await settle(await find(order))
  if (o.status === "paid" || o.status === "sent") throw new Stop(o.status === "paid" ? "paid" : "paying", 409)
  if (o.status === "ended" || late(o)) throw new Stop("expired", 410)
  const p = await prepare(await sale(o))
  if (p === "no-funds") throw new Stop("no-funds", 409)
  if (p.opens.seller && (o.sellerOpened || o.total < DOLLAR)) throw new Stop("seller-account", 409)
  await (await redis()).set(`${ISSUED}${o.id}:${p.blockhash}`, JSON.stringify({ lastHeight: p.lastHeight, opens: p.opens }), { expiration: { type: "EX", value: 180 } })
  return { transaction: p.transaction, blockhash: p.blockhash, network: NETWORK, wallet: o.buyer, order: shownOrder(o) }
}

/** The signed payment comes back. Checked, tried out, written down, and only then signed by us and sent. */
export async function finish(order: string, transaction: string, hash: string) {
  let o = await settle(await find(order))
  if (o.status === "paid" || o.status === "sent") return shownOrder(o)
  if (o.status === "ended" || late(o)) throw new Stop("expired", 410)
  const r = await redis(), kept = await r.get(`${ISSUED}${o.id}:${hash}`)
  if (!kept) throw new Stop("too-slow", 410)
  const { lastHeight, opens } = JSON.parse(kept) as { lastHeight: number; opens: Opens }, signed = await readSigned(await sale(o), transaction, { blockhash: hash, opens })
  if (!signed) throw new Stop("wrong-payment", 400)
  const would = await tryOut(signed.wire)
  if (would !== "ok") throw new Stop(would === "expired" ? "too-slow" : would, would === "refused" ? 502 : would === "expired" ? 410 : 409)
  const { wire, tx } = signed.finish()
  await rpc("faberland_market_sent", { p_order: o.id, p_tx: tx, p_height: lastHeight, p_opens: opens.seller })
  await r.set(`${ISSUED}wire:${tx}`, wire, { expiration: { type: "EX", value: 180 } }).catch(() => {})
  await send(wire)
  // Usually final within a second. If not, the page keeps asking.
  o = await find(o.id)
  for (let i = 0; i < 6 && o.status === "sent"; i++) { await new Promise((done) => setTimeout(done, 400)); try { o = await settle(o) } catch (e) { if (!(e instanceof Down)) throw e } }
  return shownOrder(o)
}

let swept = 0
/** Finishes what others left half done: payments nobody came back for, and things held for people who never paid. Runs when the market is looked at. */
export async function sweep(): Promise<void> {
  if (Date.now() - swept < 5_000) return
  swept = Date.now()
  try {
    await rpc("faberland_market_tidy", {})
    await work()
    for (const x of await rpc<string[]>("faberland_market_open", { p_network: NETWORK })) await look(x)
  } catch (e) { if (!(e instanceof Down)) console.error("Market:", e instanceof Error ? e.message : "failed") }
}

/** For the team's page: money that came in without an order, and whether the wallet that pays Solana's costs needs a refill. */
export async function teamView() {
  if (!solanaOpen()) return null
  swept = 0; await sweep()
  const [stuck, lost, left] = await Promise.all([rpc<string[]>("faberland_market_open", { p_network: NETWORK, p_seconds: 600 }), strays((txs) => rpc<string[]>("faberland_market_known", { p_txs: txs })), costsLeft()])
  return { stuck, lost, left: left / 1e9, low: left < 20_000_000, address: feeAddress() }
}
