// Property as NFTs. A piece of property is one NFT in its owner's wallet, and that NFT says whose it is. The database follows.
// How the two stay together: we never write "this is yours now" for an NFT unless Solana showed it, and every answer carries its moment, so an old look
// can't undo a newer one. Everything we send ourselves is safe to send twice, because a thing always becomes the same NFT.
import { createHash, randomBytes } from "node:crypto"
import { type Instruction, address } from "@solana/kit"
import { type Facts, type Nft, allow, create, createCollection, insideOf, letGo, takeBack, takeOut, transfer, write } from "@/lib/core"
import { Down, Refused, rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { type Owned, Stop, ownedBy } from "@/lib/player"
import { redis } from "@/lib/redis"
import { NETWORK, askFor, doOurs, feeAddress, heldBy, isPerson, isThere, keyFor, readBack, readNfts, say, send, solanaOpen, treasury, tryOut } from "@/lib/solana"
import { SITE_URL } from "@/lib/site"

/** Off until NFTS_OPEN is "yes" in Vercel, and db/005_nfts.sql is in the database. */
export const nftsOpen = () => process.env.NFTS_OPEN === "yes" && solanaOpen()
const open = () => { if (!nftsOpen()) throw new Stop("closed", 503) }
/** A preview's links stay on that preview: the live site may not have these pages yet. */
export const site = () => { const v = process.env.VERCEL_ENV === "preview" && (process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL); return v ? `https://${v}` : SITE_URL }
const daily = () => { const n = Number(process.env.NFT_DAILY_MAX); return Number.isInteger(n) && n > 0 ? n : 300 }
/** What another marketplace is asked to pay Faberland when it resells one of ours, in hundredths of a percent. */
const ROYALTY = 500
const nap = (ms: number) => new Promise((done) => setTimeout(done, ms)), us = () => address(feeAddress())

export type Thing = { id: string; sku: string; name: string; kind: string; picture: string | null; room: number; tradable: boolean; state: Record<string, unknown>; wallet: string | null; nft: string | null; vault: string | null; nftState: string; inside: string | null; recordAt: string; listed: boolean; contents: { itemId: string; sku: string; name: string; nft: string }[] }
export const thing = (id: string) => rpc<Thing | null>("faberland_nft_thing", { p_item: id })

// ---------- the collection
let ours = ""
/** The one collection all our NFTs are in. Made the first time it is needed. */
async function home(): Promise<string> {
  if (ours) return ours
  const key = keyFor("collection"), h = await rpc<{ collection: string; made: boolean }>("faberland_nft_home", { p_network: NETWORK, p_collection: key.address })
  if (!h.made) {
    if (h.collection !== key.address) { console.error("NFTs: SOLANA_FEE_KEY changed before the collection was made."); throw new Down("collection") }
    if (!(await isThere(h.collection))) { await doOurs([createCollection({ us: us(), collection: key.address, name: "Faberland", uri: `${site()}/api/nft/collection`, royaltyTo: treasury()!, bps: ROYALTY })], [key]); for (let i = 0; i < 8 && !(await isThere(h.collection)); i++) await nap(400) }
    if (!(await isThere(h.collection))) throw new Down("collection")
    await rpc("faberland_nft_home", { p_network: NETWORK, p_collection: h.collection, p_made: true })
  }
  return (ours = h.collection)
}

// ---------- what is written on an NFT
const INLINE = 500
/** Its own record: what it is, and its paint and parts. When that is long, the NFT holds its fingerprint and the page behind it the text. */
export function facts(t: { sku: string; kind: string; state: unknown }): Facts {
  const state = JSON.stringify(t.state ?? {}), out: Facts = [["sku", t.sku], ["kind", t.kind]]
  if (state !== "{}") out.push(Buffer.byteLength(state) <= INLINE ? ["state", state] : ["state-sha256", createHash("sha256").update(state).digest("hex")])
  return out
}
const make = async (id: string, t: { sku: string; name: string; kind: string; state: unknown; tradable: boolean }, owner: string) => create({ us: us(), asset: keyFor(id).address, collection: address(await home()), owner: address(owner), name: t.name.slice(0, 60), uri: `${site()}/api/nft/${id}`, facts: facts(t), bound: !t.tradable })

type Row = { nft: string; owner: string | null; slot: number }
const rows = (nfts: string[], r: { slot: number; nfts: (Nft | null)[] }): Row[] => nfts.map((nft, i) => ({ nft, owner: r.nfts[i]?.owner ?? null, slot: r.slot }))
const seen = (list: Row[]) => (list.length ? rpc("faberland_nft_seen", { p_rows: list }) : null)
/** Looks at these NFTs and writes down whose they are. */
async function look(nfts: string[]) { const r = await readNfts(nfts); await seen(rows(nfts, r)); return r.nfts }
async function until(nft: string, right: (n: Nft | null) => boolean, tries = 6) { for (let i = 0; i < tries; i++) { const n = (await readNfts([nft])).nfts[0]; if (right(n)) return true; await nap(350) } return false }

// ---------- the work nobody waits for
let worked = 0
/** Makes the NFTs that are still missing, writes new paint on them, and takes back what we lent. Runs when someone looks. */
export async function work(limit = 4): Promise<void> {
  if (!nftsOpen() || Date.now() - worked < 3_000) return
  worked = Date.now()
  try {
    const collection = address(await home())
    await Promise.all((await rpc<{ what: "make" | "write" | "take"; thing: Thing }[]>("faberland_nft_todo", { p_limit: limit, p_daily: daily() })).map(async ({ what, thing: t }) => {
      try {
        if (what === "make") {
          const key = keyFor(t.id), nft = t.nft ?? key.address
          if (t.nft && t.nft !== key.address) { console.error("NFTs: made with another SOLANA_FEE_KEY:", t.id); return }
          if (!(await rpc<boolean>("faberland_nft_start", { p_item: t.id, p_nft: nft, p_vault: await insideOf(address(nft)) }))) return
          // An earlier try may have worked while its answer got lost.
          if (!(await isThere(nft))) { await doOurs([await make(t.id, t, t.wallet!)], [key]); await until(nft, (n) => n !== null) }
          await look([nft])
        } else if (what === "write") {
          const want = facts(t), right = (n: Nft | null) => n !== null && JSON.stringify(Object.entries(n.facts)) === JSON.stringify(want), now = (await readNfts([t.nft!])).nfts[0]
          if (!now) return void (await look([t.nft!]))
          if (!right(now)) { await doOurs([write({ us: us(), asset: address(t.nft!), collection, facts: want })]); if (!(await until(t.nft!, right))) return }
          await rpc("faberland_nft_written", { p_item: t.id, p_record_at: t.recordAt })
        } else {
          if ((await readNfts([t.nft!])).nfts[0]) { await doOurs([takeBack({ us: us(), asset: address(t.nft!), collection })]); if (!(await until(t.nft!, (n) => n === null))) return }
          await look([t.nft!])
        }
      } catch (e) { if (!(e instanceof Down)) console.error("NFTs:", what, t.id, e instanceof Error ? e.message : "failed") }
    }))
  } catch (e) { if (!(e instanceof Down)) console.error("NFTs:", e instanceof Error ? e.message : "failed") }
}

// ---------- whose is it now
const MINE_SECONDS = 10, KNOWN_SECONDS = 60
/** Asks Solana what this player holds, and brings our list up to date. "all" also finds what arrived from elsewhere. "known" only checks what we think they have, which is much cheaper.
 *  Solana quiet: the last answer we had stands, and `asOf` in the answer says how old it is. */
export async function fresh(me: Owned, how: "all" | "known"): Promise<Owned> {
  if (!nftsOpen()) return me
  try {
    if (me.wallet && me.waiting?.length && (await rpc<number>("faberland_settle_in", { p_account: me.id }))) { worked = 0; me = (await ownedBy(me.id)) ?? me }
    if (me.wallet && Date.now() - new Date(me.syncedAt ?? 0).getTime() > (how === "all" ? MINE_SECONDS : KNOWN_SECONDS) * 1000) await sync(me.id, me.wallet, how)
    await work()
  } catch (e) { if (!(e instanceof Down)) throw e }
  return (await ownedBy(me.id)) ?? me
}
async function sync(account: string, wallet: string, how: "all" | "known") {
  type Known = { nft: string; vault: string | null; ours: boolean }
  const known = (list: string[]) => rpc<Known[]>("faberland_nft_known", { p_wallet: wallet, p_nfts: list })
  const found = new Map<string, Row>()
  // Some Solana nodes don't answer the question "what does this wallet hold". Then we still check everything we know of, and only miss what arrived from elsewhere.
  if (how === "all") try {
    const collection = await home(), held = await heldBy(wallet, collection)
    for (const n of held.nfts) found.set(n.nft, { nft: n.nft, owner: n.owner, slot: held.slot })
    // And what is packed in their chests and garages.
    for (const k of (await known([...found.keys()])).filter((x) => x.vault && found.has(x.nft)).slice(0, 25)) { const r = await heldBy(k.vault!, collection); for (const n of r.nfts) found.set(n.nft, { nft: n.nft, owner: n.owner, slot: r.slot }) }
  } catch (e) { if (!(e instanceof Down)) throw e }
  // What we believed was theirs and did not just see: where is it now?
  const rest = (await known([])).filter((k) => k.ours && !found.has(k.nft)).map((k) => k.nft)
  await seen([...found.values(), ...(rest.length ? rows(rest, await readNfts(rest)) : [])])
  await rpc("faberland_nft_synced", { p_account: account })
}

// ---------- asking the owner's wallet: sell, send, pack, take out. Only the owner can, and only by signing.
type Ask = { id: string; kind: "sell" | "send" | "pack" | "unpack"; wallet: string; nfts: string[]; to?: string; holder?: string; listing?: string; title: string; text: string; until: number }
const ASK = "faberland:ask:", DONE = "faberland:ask-done:", ISSUED = "faberland:ask-issued:", ASK_SECONDS = 900
const shown = (a: Ask, done: boolean) => ({ id: a.id, kind: a.kind, status: done ? "done" : a.until <= Date.now() ? "ended" : "open", title: a.title, text: a.text, wallet: a.wallet, until: new Date(a.until).toISOString(), approve: `${site()}/pay?approve=${a.id}`, ...(a.listing ? { listing: a.listing } : {}), test: true })
async function keep(a: Omit<Ask, "id" | "until">) {
  const full: Ask = { ...a, id: randomBytes(24).toString("base64url"), until: Date.now() + ASK_SECONDS * 1000 }
  await (await redis()).set(ASK + full.id, JSON.stringify(full), { expiration: { type: "EX", value: 86400 } })
  return shown(full, false)
}
/** One of this player's own things, ready to be moved. */
async function movable(me: Owned, id: unknown, packed = false): Promise<Thing & { nft: string }> {
  if (!isId(id)) throw new Stop("bad", 400)
  if (!me.wallet) throw new Stop("no-wallet", 409)
  const t = await thing(id.toLowerCase())
  if (!t || t.wallet !== me.wallet) throw new Stop("not-owned", 409)
  if (!t.tradable) throw new Stop("not-tradable", 409)
  if (t.nftState !== "made" || !t.nft) { worked = 0; await work(); throw new Stop("not-ready", 409) }
  if (t.listed) throw new Stop("listed", 409)
  if (!packed && t.inside) throw new Stop("packed", 409)
  return t as Thing & { nft: string }
}
const few = (v: unknown, max: number) => { if (!Array.isArray(v) || !v.length || v.length > max || new Set(v).size !== v.length) throw new Stop("bad", 400); return v as unknown[] }
const names = (l: { name: string }[]) => l.map((x) => x.name).join(", ")
const along = (t: Thing) => (t.contents.length ? ` What is packed in it goes along: ${names(t.contents)}.` : "")

/** Called by the market once the listing is written down. */
export async function askToSell(me: Owned, item: string, listing: string, price: string) {
  open()
  const t = await movable(me, item)
  // Still allowed from an earlier time? Take that back first, so that every sale has its own yes.
  if ((await readNfts([t.nft])).nfts[0]?.seller === us()) { await giveBack(t.nft); if (!(await until(t.nft, (n) => n?.seller !== us()))) throw new Stop("down", 503) }
  return keep({ kind: "sell", wallet: me.wallet!, nfts: [t.nft], listing, title: `Sell ${t.name} for ${price} USDC`, text: `You keep it until someone pays. Then it goes to them and the money goes to you, in one step.${along(t)}` })
}
export async function askTo(me: Owned, b: Record<string, unknown>) {
  open()
  if (b.do === "send") {
    const t = await movable(me, b.itemId); let to = typeof b.to === "string" ? b.to.trim() : "", name = ""
    if (isId(to)) { const p = await ownedBy(to.toLowerCase()); if (!p?.wallet || p.status !== "active") throw new Stop("other-no-wallet", 409); to = p.wallet; name = p.name ?? "a player" }
    if (!isPerson(to)) throw new Stop("wallet", 400)
    if (to === me.wallet) throw new Stop("bad", 400)
    return keep({ kind: "send", wallet: me.wallet!, nfts: [t.nft], to, title: `Send ${t.name}`, text: `It goes to ${name ? `${name}, ` : ""}${to}. You get nothing for it, and only they can send it back.${along(t)}` })
  }
  const pack = b.do === "pack"; if (!pack && b.do !== "unpack") throw new Stop("bad", 400)
  const h = await movable(me, b.in), list: (Thing & { nft: string })[] = []
  for (const id of few(b.items, pack ? 6 : 4)) list.push(await movable(me, id, !pack))
  if (!h.room || list.some((t) => t.id === h.id || (pack ? t.room > 0 : t.inside !== h.id)) || (pack && h.contents.length + list.length > h.room)) throw new Stop("no-room", 409)
  return keep(pack
    ? { kind: "pack", wallet: me.wallet!, nfts: list.map((t) => t.nft), to: h.vault!, title: `Pack ${names(list)} in ${h.name}`, text: `From now on whoever owns ${h.name} owns what is in it, also when it is sold on another website. You can take things out again.` }
    : { kind: "unpack", wallet: me.wallet!, nfts: list.map((t) => t.nft), to: me.wallet!, holder: h.nft, title: `Take ${names(list)} out of ${h.name}`, text: "It comes back into your wallet as its own NFT." })
}

async function stepsOf(a: Ask, before: boolean): Promise<Instruction[]> {
  const collection = address(await home()), owner = address(a.wallet), one = { us: us(), collection }
  const list = a.kind === "sell" ? [allow({ ...one, asset: address(a.nfts[0]), owner, before })]
    : a.kind === "unpack" ? await Promise.all(a.nfts.map((n) => takeOut({ ...one, holder: address(a.holder!), owner, asset: address(n), to: owner })))
    : a.nfts.map((n) => transfer({ ...one, asset: address(n), by: owner, to: address(a.to!) }))
  return [...list, say(`Faberland: ${a.title}`.slice(0, 200))]
}
async function find(id: string): Promise<{ a: Ask; done: boolean }> {
  open()
  const r = await redis(), v = /^[\w-]{32}$/.test(id) ? await r.get(ASK + id) : null
  if (!v) throw new Stop("unknown-order", 404)
  return { a: JSON.parse(v), done: (await r.get(DONE + id)) !== null }
}
/** Did it happen? Only Solana knows, so only Solana is asked. */
async function settle(a: Ask): Promise<boolean> {
  const now = await look(a.nfts)
  if (!now.every((n) => (a.kind === "sell" ? n?.owner === a.wallet && n.seller === us() : n?.owner === a.to))) return false
  // Allowed for a sale that was taken down in the meantime: then it is simply not for sale.
  if (a.kind === "sell") try { await rpc("faberland_nft_open", { p_listing: a.listing }) } catch (e) { if (!(e instanceof Refused)) throw e }
  await (await redis()).set(DONE + a.id, "1", { expiration: { type: "EX", value: 86400 } })
  return true
}
/** Whoever has the address of a request may look at it. Only the owner's wallet can say yes to it. */
export async function seeAsk(id: string) {
  const { a, done } = await find(id)
  if (done || a.until <= Date.now() - 120_000) return shown(a, done)
  try { return shown(a, (await (await redis()).get(`${ISSUED}${a.id}:any`)) ? await settle(a) : false) } catch (e) { if (e instanceof Down) return shown(a, false); throw e }
}
export async function startAsk(id: string) {
  const { a, done } = await find(id)
  if (done) throw new Stop("done", 409)
  if (a.until <= Date.now()) throw new Stop("expired", 410)
  const now = (await readNfts(a.nfts)).nfts, from = a.kind === "unpack" ? await insideOf(address(a.holder!)) : a.wallet
  if (!now.every((n) => n?.owner === from && !n.bound)) { await look(a.nfts); throw new Stop("not-owned", 409) }
  const before = now[0]!.mayAllow, p = await askFor(await stepsOf(a, before))
  const r = await redis(); await r.set(`${ISSUED}${a.id}:${p.blockhash}`, before ? "1" : "0", { expiration: { type: "EX", value: 180 } }); await r.set(`${ISSUED}${a.id}:any`, "1", { expiration: { type: "EX", value: 3600 } })
  return { ...p, network: NETWORK, wallet: a.wallet }
}
export async function finishAsk(id: string, transaction: string, hash: string) {
  const { a, done } = await find(id)
  if (done) return shown(a, true)
  const kept = await (await redis()).get(`${ISSUED}${a.id}:${hash}`)
  if (!kept) throw new Stop("too-slow", 410)
  const signed = await readBack(transaction, hash, a.wallet, await stepsOf(a, kept === "1"))
  if (!signed) throw new Stop("wrong-payment", 400)
  const would = await tryOut(signed.wire)
  if (would !== "ok") { if (await settle(a)) return shown(a, true); throw new Stop(would === "expired" ? "too-slow" : "refused", would === "expired" ? 410 : 502) }
  await send(signed.finish().wire)
  // Usually there within a second. If not, the page keeps asking.
  for (let i = 0; i < 6; i++) { await nap(350); try { if (await settle(a)) return shown(a, true) } catch (e) { if (!(e instanceof Down)) throw e } }
  return shown(a, false)
}
/** A listing came down: we no longer need the permission, so we drop it. If this fails nothing is lost: it is dropped before the next sale, and by Solana when the thing moves. */
export async function giveBack(nft: string) { if ((await readNfts([nft])).nfts[0]?.seller === us()) await doOurs([letGo({ us: us(), asset: address(nft), collection: address(await home()) })]) }

// ---------- buying: the NFT moves, or is made, in the very payment that buys it
type Sold = { id: string; buyer: string; seller: string | null; itemId: string | null; sku: string; name: string; kind: string; state: unknown; unique?: boolean; bound?: boolean; room?: number; nft?: string | null; nftState?: string | null; vault?: string | null; contents?: { nft: string }[] }
export async function inPayment(o: Sold): Promise<{ steps: Instruction[]; signers: ReturnType<typeof keyFor>[] } | undefined> {
  if (o.itemId === null) {
    if (!nftsOpen() || !o.unique) return
    const key = keyFor(o.id)
    if (!(await rpc<boolean>("faberland_nft_order", { p_order: o.id, p_nft: key.address, p_vault: await insideOf(key.address) }))) throw new Stop("expired", 410)
    return { steps: [await make(o.id, { ...o, tradable: !o.bound }, o.buyer)], signers: [key] }
  }
  if (!o.nftState || o.nftState === "none") return
  open()
  // The seller may have sold it on another website a second ago. Then there is nothing to buy here, and nobody pays.
  const n = (await look([o.nft!]))[0], collection = await home()
  if (!n || n.owner !== o.seller || n.seller !== us() || n.collection !== collection) throw new Stop("sold-out", 409)
  // Or have emptied the chest.
  if (o.room) { const now = new Set((await heldBy(o.vault!, collection)).nfts.map((x) => x.nft)); if (!(o.contents ?? []).every((c) => now.has(c.nft))) { await look((o.contents ?? []).map((c) => c.nft)); throw new Stop("changed", 409) } }
  return { steps: [transfer({ us: us(), asset: address(o.nft!), collection: address(collection), by: us(), to: address(o.buyer) })], signers: [] }
}

// ---------- doors
export type Door = { open: boolean; why: string }
/** May this player enter these places? The game's server asks. A place we don't know is closed. */
export async function doors(me: Owned, places: string[]): Promise<Record<string, Door>> {
  const got = await rpc<Record<string, Door & { ask?: string[] }>>("faberland_doors_of", { p_account: me.id, p_places: places }), out: Record<string, Door> = {}
  const theirs = new Map<string, boolean>()
  for (const p of places) {
    const d = got[p]; if (!d) { out[p] = { open: false, why: "unknown" }; continue }
    let key = false
    // An owner may name someone else's collection as the key.
    if (!d.open && me.wallet && nftsOpen()) for (const c of (d.ask ?? []).slice(0, 5)) {
      if (!theirs.has(c)) try { theirs.set(c, (await heldBy(me.wallet, c)).nfts.length > 0) } catch { theirs.set(c, false) }
      if (theirs.get(c)) { key = true; break }
    }
    out[p] = key ? { open: true, why: "key" } : { open: d.open, why: d.why }
  }
  return out
}

/** What a wallet or another marketplace reads about one of our NFTs. No names of players in it. */
export async function page(id: string) {
  const picture = (p: string | null) => `${SITE_URL}${p ?? "/img/mark-star.png"}`
  if (id === "collection") return { name: "Faberland", description: "Things people own in Faberland: clothes, cars, weapons, keys and places.", image: picture(null), external_url: SITE_URL }
  const t = isId(id) ? await thing(id.toLowerCase()) : null
  if (!t) return null
  return { name: t.name, description: `${t.name}, from Faberland. ${t.kind === "key" || t.kind === "place" ? "It opens its door to whoever holds it." : "Whoever holds it can use it in Faberland."}${t.room ? " What is packed in it goes along with it." : ""}`, image: picture(t.picture), external_url: SITE_URL,
    attributes: [{ trait_type: "Kind", value: t.kind }, ...Object.entries(t.state ?? {}).filter(([, v]) => ["string", "number", "boolean"].includes(typeof v)).slice(0, 20).map(([k, v]) => ({ trait_type: k, value: String(v).slice(0, 80) })), ...(t.contents.length ? [{ trait_type: "Holds", value: names(t.contents) }] : [])],
    properties: { category: "image", sku: t.sku, state: t.state, contents: t.contents.map(({ sku, name, nft }) => ({ sku, name, nft })) } }
}
