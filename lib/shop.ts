// The clothing shop. Printify holds the products and prints them, Stripe takes the payment, Redis remembers the orders.
// The browser only ever says which variant, how many and which country: prices, delivery and payment are checked here.
import type Stripe from "stripe"
import { payable, stripe, testMode } from "@/lib/pay"
import * as pfy from "@/lib/printify"
import { hasRedis, redis } from "@/lib/redis"

const CATALOG = "faberland:shop:catalog", SHOWN = "faberland:shop:shown", RATES = "faberland:shop:rates:", ORDER = "faberland:order:", ORDERS = "faberland:orders", BY_PRINTIFY = "faberland:orders:printify", LOST = "faberland:orders:lost"
const DAY = 86400, MAX_LINES = 12, MAX_EACH = 10

/** Real cards stay off until SHOP_LIVE is "yes" in Vercel, even with a live key. */
export const shopOpen = () => pfy.hasPrintify() && payable("SHOP_LIVE")
const NAMES: Record<string, string> = { US: "United States", CA: "Canada", GB: "United Kingdom", AU: "Australia", NZ: "New Zealand", FR: "France", DE: "Germany", BE: "Belgium", NL: "Netherlands", ES: "Spain", IT: "Italy", IE: "Ireland", CH: "Switzerland", SE: "Sweden", NO: "Norway", DK: "Denmark", JP: "Japan" }
/** Where the shop sends. SHOP_COUNTRIES in Vercel, two-letter codes with commas. Canada and the United States without it. */
export const countries = (): [string, string][] => {
  const list = (process.env.SHOP_COUNTRIES ?? "").toUpperCase().split(/[\s,]+/).filter((c) => c in NAMES)
  return (list.length ? [...new Set(list)] : ["CA", "US"]).map((c) => [c, NAMES[c]])
}

// ---------- products
export type Variant = { id: number; price: number; options: number[]; label: string }
export type Product = { id: string; title: string; text: string; options: { name: string; color: boolean; values: { id: number; title: string; hex?: string }[] }[]; variants: Variant[]; images: { src: string; for: number[] }[] }

const plain = (html: string) => html.replace(/<(br|\/p|\/li|\/h\d|\/div)[^>]*>/gi, "\n").replace(/<[^>]*>/g, "")
  .replace(/&(nbsp|amp|lt|gt|quot|#39|rsquo|lsquo|rdquo|ldquo|ndash|mdash);/g, (_, e: string) => ({ nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', rdquo: '"', ldquo: '"', ndash: "-", mdash: "-" })[e] ?? "'")
  .replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim().slice(0, 1500)
const printifyImage = (src: string) => { try { const u = new URL(src); return u.protocol === "https:" && /(^|\.)printify\.com$/.test(u.hostname) } catch { return false } }
const sellable = (v: pfy.PfyVariant) => v.is_enabled && v.is_available && Number.isInteger(v.price) && v.price >= 100

function tidy(p: pfy.PfyProduct): Product | null {
  const live = p.variants.filter(sellable); if (!live.length) return null
  const used = new Set(live.flatMap((v) => v.options)), ids = new Set(live.map((v) => v.id))
  live.sort((a, b) => Number(b.is_default ?? false) - Number(a.is_default ?? false))
  // One picture for every colour first, then a few more of the default one.
  const seen = new Set<number>(), images: Product["images"] = [], colors = new Set(p.options.filter((o) => o.type === "color").flatMap((o) => o.values.map((v) => v.id)))
  const colorOf = new Map(live.map((v) => [v.id, v.options.find((o) => colors.has(o)) ?? 0]))
  for (const i of [...p.images].sort((a, b) => Number(b.is_default ?? false) - Number(a.is_default ?? false))) {
    const mine = i.variant_ids.filter((v) => ids.has(v)); if (!mine.length || !printifyImage(i.src) || images.length >= 40) continue
    const fresh = mine.some((v) => !seen.has(colorOf.get(v)!)); if (!fresh && images.length >= 24) continue
    mine.forEach((v) => seen.add(colorOf.get(v)!)); images.push({ src: i.src, for: mine })
  }
  return {
    id: p.id, title: p.title.slice(0, 120), text: plain(p.description ?? ""), images,
    options: p.options.map((o) => ({ name: o.name, color: o.type === "color", values: o.values.filter((v) => used.has(v.id)).map((v) => ({ id: v.id, title: v.title, ...(/^#[0-9a-f]{3,8}$/i.test(v.colors?.[0] ?? "") ? { hex: v.colors![0] } : {}) })) })),
    variants: live.map((v) => ({ id: v.id, price: v.price, options: v.options, label: v.title })),
  }
}

export const shownIds = async () => new Set(await (await redis()).sMembers(SHOWN))
export async function show(id: string, on: boolean) {
  const r = await redis()
  if (on) await r.sAdd(SHOWN, id); else await r.sRem(SHOWN, id)
  await r.del(CATALOG)
}
/** What visitors see: the products the team chose to show, fresh from Printify every five minutes. */
export async function catalog(): Promise<Product[]> {
  if (!pfy.hasPrintify() || !hasRedis()) return []
  const r = await redis(), kept = await r.get(CATALOG)
  if (kept) return JSON.parse(kept)
  const shown = await shownIds(), list = shown.size ? (await pfy.allProducts()).filter((p) => shown.has(p.id)).flatMap((p) => tidy(p) ?? []) : []
  await r.set(CATALOG, JSON.stringify(list), { expiration: { type: "EX", value: 300 } })
  return list
}
/** For the team: every product in the Printify store, with what it costs and what is left. */
export async function stock() {
  const [all, shown] = await Promise.all([pfy.allProducts(), shownIds()])
  return all.map((p) => {
    const v = p.variants.filter(sellable), prices = v.map((x) => x.price), left = v.map((x) => x.price - (x.cost ?? x.price))
    return { id: p.id, title: p.title, shown: shown.has(p.id), variants: v.length, low: Math.min(...prices), high: Math.max(...prices), left: Math.min(...left) }
  })
}

// ---------- what an order costs
export type Line = { product: string; variant: number; quantity: number; title: string; label: string; price: number; image?: string }
export type Quote = { lines: Line[]; country: string; shipping: number; total: number }
export type Wrong = "bad" | "gone" | "country"

async function rates(blueprint: number, provider: number): Promise<pfy.PfyShipping> {
  const r = await redis(), key = `${RATES}${blueprint}:${provider}`, kept = await r.get(key)
  if (kept) return JSON.parse(kept)
  const v = await pfy.shippingOf(blueprint, provider)
  await r.set(key, JSON.stringify(v), { expiration: { type: "EX", value: 6 * 3600 } })
  return v
}

/** Reads the products from Printify again, so an old page cannot buy at an old price. */
export async function quote(items: unknown, country: string): Promise<Quote | Wrong> {
  if (!Array.isArray(items) || !items.length || items.length > MAX_LINES) return "bad"
  if (!countries().some(([c]) => c === country)) return "country"
  const want = new Map<string, { product: string; variant: number; quantity: number }>()
  for (const i of items) {
    const product = String(i?.product ?? ""), variant = Number(i?.variant), quantity = Number(i?.quantity), key = `${product}:${variant}`
    if (!/^[0-9a-f]{24}$/i.test(product) || !Number.isSafeInteger(variant) || !Number.isInteger(quantity) || quantity < 1) return "bad"
    const n = (want.get(key)?.quantity ?? 0) + quantity; if (n > MAX_EACH) return "bad"
    want.set(key, { product, variant, quantity: n })
  }
  const shown = await shownIds(), ids = [...new Set([...want.values()].map((w) => w.product))]
  if (ids.some((id) => !shown.has(id))) return "gone"
  const found = new Map(await Promise.all(ids.map(async (id) => [id, await pfy.oneProduct(id).catch((e) => { if (e instanceof pfy.PrintifyError && e.status === 404) return null; throw e })] as const)))
  const lines: Line[] = [], parcels = new Map<number, { first: number; more: number; n: number }[]>()
  for (const w of want.values()) {
    const p = found.get(w.product), v = p?.variants.find((x) => x.id === w.variant)
    if (!p || !v || !sellable(v)) return "gone"
    const image = p.images.find((i) => i.variant_ids.includes(v.id) && printifyImage(i.src))?.src
    lines.push({ ...w, title: p.title.slice(0, 120), label: v.title, price: v.price, ...(image ? { image } : {}) })
    const fits = (await rates(p.blueprint_id, p.print_provider_id)).profiles.filter((f) => f.variant_ids.includes(v.id))
    const rate = fits.find((f) => f.countries.includes(country)) ?? fits.find((f) => f.countries.includes("REST_OF_THE_WORLD"))
    if (!rate) return "country"
    parcels.set(p.print_provider_id, [...(parcels.get(p.print_provider_id) ?? []), { first: rate.first_item.cost, more: rate.additional_items.cost, n: w.quantity }])
  }
  // Each print shop sends its own parcel: its dearest piece at the first-item price, every other piece at the extra-item price.
  let shipping = 0
  for (const list of parcels.values()) {
    const top = list.reduce((a, b) => (b.first - b.more > a.first - a.more ? b : a))
    shipping += top.first - top.more + list.reduce((s, x) => s + x.more * x.n, 0)
  }
  return { lines, country, shipping, total: shipping + lines.reduce((s, l) => s + l.price * l.quantity, 0) }
}

// ---------- orders
// waiting: not paid. paid: paid, not at the printer yet. sent: at Printify. printing, shipped, delivered, cancelled: what Printify says. help: the team has to look.
export type Status = "waiting" | "paid" | "sent" | "printing" | "shipped" | "delivered" | "cancelled" | "help"
export type Order = Quote & { id: string; status: Status; at: number; test: boolean; owner?: string; session?: string; email?: string; printify?: string; cost?: number; tried?: boolean; note?: string; back?: "refund" | "dispute"; checked?: number; parcels?: { carrier: string; number: string; url: string }[] }
const now = () => Math.floor(Date.now() / 1000), isId = (v: string) => /^[0-9a-f]{8}-[0-9a-f-]{27}$/.test(v)

export async function readOrder(id: string): Promise<Order | null> {
  const v = isId(id) ? await (await redis()).get(ORDER + id) : null
  return v ? JSON.parse(v) : null
}
async function save(o: Order) {
  const r = await redis()
  if (o.status === "waiting") return void (await r.set(ORDER + o.id, JSON.stringify(o), { expiration: { type: "EX", value: 3 * DAY } }))
  await r.set(ORDER + o.id, JSON.stringify(o)); await r.zAdd(ORDERS, { score: o.at, value: o.id })
  if (o.printify) await r.hSet(BY_PRINTIFY, o.printify, o.id)
}
/** One change at a time per order, so Stripe's message and the page coming back never order twice. */
async function alone<T>(id: string, work: () => Promise<T>): Promise<T> {
  const r = await redis(), key = `${ORDER}${id}:busy`, mark = crypto.randomUUID()
  for (let i = 0; (await r.set(key, mark, { expiration: { type: "EX", value: 90 }, condition: "NX" })) !== "OK"; i++) {
    if (i > 80) throw new Error("order is busy")
    await new Promise((ok) => setTimeout(ok, 250))
  }
  try { return await work() } finally { if ((await r.get(key)) === mark) await r.del(key) }
}

export async function checkout(q: Quote, site: string, user?: { id: string; email: string } | null): Promise<string> {
  const o: Order = { ...q, id: crypto.randomUUID(), status: "waiting", at: now(), test: testMode(), ...(user ? { owner: user.id } : {}) }
  await save(o)
  const s = await stripe().checkout.sessions.create({
    mode: "payment", ...(user?.email ? { customer_email: user.email } : {}),
    line_items: q.lines.map((l) => ({ quantity: l.quantity, price_data: { currency: "usd", unit_amount: l.price, product_data: { name: l.title, description: l.label, ...(l.image ? { images: [l.image] } : {}) } } })),
    shipping_address_collection: { allowed_countries: [q.country as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry] },
    shipping_options: [{ shipping_rate_data: { type: "fixed_amount", display_name: "Standard delivery", fixed_amount: { amount: q.shipping, currency: "usd" } } }],
    metadata: { site: "faberland", kind: "shop", order: o.id },
    expires_at: now() + 31 * 60,
    success_url: `${site}/order?id=${o.id}&paid={CHECKOUT_SESSION_ID}`, cancel_url: `${site}/cart`,
  })
  if (!s.url) throw new Error("Stripe gave no address")
  return s.url
}

export const isShop = (s: Stripe.Checkout.Session) => s.metadata?.site === "faberland" && s.metadata.kind === "shop"

/** A paid Stripe checkout becomes one order at Printify, once. Throws when it should be tried again. */
export async function settle(s: Stripe.Checkout.Session): Promise<Order | null> {
  if (!isShop(s) || s.payment_status !== "paid") return null
  const id = s.metadata!.order ?? ""
  return alone(id, async () => {
    const o = await readOrder(id)
    if (!o) { await (await redis()).sAdd(LOST, s.id); console.error("Shop: paid order not found", s.id); return null }
    if (o.status === "waiting") {
      Object.assign(o, { status: "paid", session: s.id, email: s.customer_details?.email ?? "" })
      if (s.amount_total !== o.total || s.currency !== "usd") Object.assign(o, { status: "help", note: "The amount paid is not the amount of the order. Check it in Stripe." })
      await save(o)
    }
    if (o.session !== s.id) { await (await redis()).sAdd(LOST, s.id); return o }
    if (o.status === "paid" && !o.back) await toPrinter(o, s)
    return o
  })
}

/** The money went back, or the bank is taking it back. Not at the printer yet: it never goes there. Already there: the team is told. */
export async function moneyBack(s: Stripe.Checkout.Session, why: "refund" | "dispute"): Promise<Order | null> {
  if (!isShop(s)) return null
  const id = s.metadata!.order ?? ""
  return alone(id, async () => {
    const r = await redis(), o = await readOrder(id)
    if (why === "refund") await r.sRem(LOST, s.id)
    if (!o || (o.session && o.session !== s.id)) return o
    Object.assign(o, { session: s.id, back: why }); if (!o.printify) o.status = "cancelled"
    await save(o); return o
  })
}

/** Inside `alone` only. */
async function toPrinter(o: Order, s: Stripe.Checkout.Session) {
  // A test payment is not money, and printing costs money: it stops here.
  if (o.test || !s.livemode) { o.note = "Paid in test mode, so nothing was sent to Printify."; return save(o) }
  const to = s.collected_information?.shipping_details, a = to?.address
  if (!to || !a?.line1 || !a.city || !a.country) { Object.assign(o, { status: "help", note: "Stripe gave no full delivery address." }); return save(o) }
  const words = to.name.trim().split(/\s+/), last = words.length > 1 ? words.pop()! : "-"
  try {
    const before = o.tried ? await pfy.findOrder(o.id) : null
    if (!before) { o.tried = true; await save(o) }
    const made = before ?? await pfy.createOrder(o.id, `Faberland ${o.id.slice(0, 8)}`, o.lines.map((l) => ({ product_id: l.product, variant_id: l.variant, quantity: l.quantity })), {
      first_name: words.join(" "), last_name: last, email: o.email ?? "", phone: s.customer_details?.phone ?? "", country: a.country, region: a.state ?? "", address1: a.line1, address2: a.line2 ?? "", city: a.city, zip: a.postal_code ?? "" })
    if (!made.id) throw new pfy.PrintifyError("Printify gave no order number", 0)
    Object.assign(o, { status: "sent", printify: String(made.id), note: undefined })
    await save(o)
  } catch (e) {
    o.note = e instanceof Error ? e.message.slice(0, 200) : "Printify failed"; await save(o)
    console.error("Shop: order not at Printify yet", o.id, o.note); throw e
  }
  if (pfy.autoPrint()) try { await pfy.sendToPrint(o.printify!) } catch { o.note = "Not sent to print by itself. Approve it in Printify."; await save(o) }
}

const FROM: Record<string, Status> = { "sending-to-production": "printing", "in-production": "printing", fulfilled: "shipped", "partially-fulfilled": "shipped", canceled: "cancelled", cancelled: "cancelled", "payment-not-received": "help", "had-issues": "help", "has-issues": "help" }
/** Asks Printify where an order is. Without `force`, at most every ten minutes. */
export async function refresh(id: string, force = false): Promise<Order | null> {
  const first = await readOrder(id)
  if (!first?.printify || (!force && (["delivered", "cancelled"].includes(first.status) || (first.checked ?? 0) > now() - 600))) return first
  return alone(id, async () => {
    const o = (await readOrder(id))!, p = await pfy.getOrder(o.printify!), sent = p.shipments ?? []
    o.checked = now(); o.status = FROM[p.status] ?? "sent"
    if (o.status === "shipped" && p.status === "fulfilled" && sent.length && sent.every((x) => x.delivered_at)) o.status = "delivered"
    o.note = p.status === "payment-not-received" ? "Printify could not charge your card. Check the payment method there." : o.status === "help" ? `Printify says: ${p.status}.` : undefined
    o.parcels = sent.map((x) => ({ carrier: String(x.carrier ?? "").slice(0, 40), number: String(x.number ?? "").slice(0, 60), url: /^https:\/\//.test(x.url ?? "") ? x.url : "" }))
    if (p.total_price !== undefined) o.cost = p.total_price + (p.total_shipping ?? 0)
    await save(o); return o
  })
}
export async function byPrintify(printify: string) { const id = await (await redis()).hGet(BY_PRINTIFY, printify); return id ? refresh(id, true) : null }
/** The team pressed "Try again" on an order that did not reach Printify. */
export async function retry(id: string) {
  const o = await readOrder(id)
  if (o?.session && o.status === "paid" && !o.test && !o.back) await settle(await stripe().checkout.sessions.retrieve(o.session))
}
export async function listOrders(limit = 200): Promise<Order[]> {
  const r = await redis(), ids = await r.zRange(ORDERS, 0, limit - 1, { REV: true })
  return ids.length ? (await r.mGet(ids.map((i) => ORDER + i))).flatMap((v) => (v ? [JSON.parse(v) as Order] : [])) : []
}
export const lostOrders = async () => (await redis()).sMembers(LOST)
/** What the buyer sees of an order. No name, email or address. */
export const forBuyer = ({ id, status, at, test, lines, shipping, total, country, parcels }: Order) => ({ id, status, at, test, lines, shipping, total, country, parcels: parcels ?? [] })
