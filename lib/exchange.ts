// Two players exchange things. One offers, the other sees exactly what goes both ways and says yes or no. Nothing moves before that yes.
import { Refused, rpc } from "@/lib/db"
import { Stop, ownedBy, type Owned } from "@/lib/player"
import { redis } from "@/lib/redis"

const OFFER = "faberland:offer:", END = "faberland:offer-end:", OPEN_SECONDS = 600, KEEP_SECONDS = 86400
type Line = { sku: string; quantity: number; itemId?: string }
type Shown = Line & { name: string; kind: string; state?: unknown }
type Offer = { id: string; from: string; to: string; fromName: string; toName: string; give: Shown[]; want: Shown[]; until: number }

export const isId = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v)

function lines(v: unknown): Line[] {
  if (!Array.isArray(v) || v.length > 10) throw new Stop("bad", 400)
  return v.map((l) => {
    const quantity = l?.quantity ?? 1
    if (typeof l?.sku !== "string" || !l.sku || l.sku.length > 80 || !Number.isInteger(quantity) || quantity < 1 || quantity > 10_000 || (l.itemId !== undefined && !isId(l.itemId))) throw new Stop("bad", 400)
    return { sku: l.sku, quantity, ...(l.itemId === undefined ? {} : { itemId: l.itemId.toLowerCase() }) }
  })
}

/** Checks one side against what that player holds right now, and adds the names the other player will read. */
function held(list: Line[], o: Owned): Shown[] {
  const seen = new Set<string>()
  return list.map((l) => {
    const thing = l.itemId ? o.uniqueItems.find((u) => u.itemId === l.itemId && u.sku === l.sku) : o.items.find((i) => i.sku === l.sku && i.quantity >= l.quantity), key = l.itemId ?? l.sku
    if (seen.has(key) || (l.itemId && l.quantity !== 1)) throw new Stop("bad", 400)
    seen.add(key)
    if (!thing) throw new Stop("not-owned", 409)
    if (!thing.tradable) throw new Stop("not-tradable", 409)
    return { ...l, name: thing.name, kind: thing.kind, ...("state" in thing ? { state: thing.state } : {}) }
  })
}

export async function makeOffer(me: Owned, body: Record<string, unknown>) {
  const give = lines(body.give), want = lines(body.want ?? [])
  if (!isId(body.id) || !isId(body.to) || !give.length) throw new Stop("bad", 400)
  const id = body.id.toLowerCase(), to = body.to.toLowerCase()
  if (to === me.id) throw new Stop("bad", 400)
  const r = await redis(), was = await r.get(OFFER + id)
  if (was) return again(JSON.parse(was), me, to, give, want)
  if (!me.wallet) throw new Stop("no-wallet", 409)
  const other = await ownedBy(to)
  if (!other || other.status !== "active" || !other.wallet) throw new Stop("other-no-wallet", 409)
  const offer: Offer = { id, from: me.id, to, fromName: me.name ?? "", toName: other.name ?? "", give: held(give, me), want: held(want, other), until: Math.floor(Date.now() / 1000) + OPEN_SECONDS }
  if ((await r.set(OFFER + id, JSON.stringify(offer), { expiration: { type: "EX", value: KEEP_SECONDS }, condition: "NX" })) !== "OK") return again(JSON.parse((await r.get(OFFER + id))!), me, to, give, want)
  return view(offer, me.id)
}

/** The same request sent twice is one offer. The same id with other things in it is refused. */
function again(o: Offer, me: Owned, to: string, give: Line[], want: Line[]) {
  const bare = (l: Line[]) => JSON.stringify(l.map((x) => [x.sku, x.quantity, x.itemId ?? null]))
  if (o.from !== me.id || o.to !== to || bare(o.give) !== bare(give) || bare(o.want) !== bare(want)) throw new Stop("id-used", 409)
  return view(o, me.id)
}

async function find(id: string, me: string): Promise<Offer> {
  const v = isId(id) ? await (await redis()).get(OFFER + id.toLowerCase()) : null, o: Offer | null = v && JSON.parse(v)
  // Someone else's offer looks the same as none.
  if (!o || (o.from !== me && o.to !== me)) throw new Stop("unknown-offer", 404)
  return o
}

async function view(o: Offer, me: string) {
  const end = await (await redis()).get(END + o.id), late = o.until * 1000 <= Date.now()
  return { id: o.id, status: end ?? (late ? "expired" : "open"), mine: o.from === me, from: { id: o.from, name: o.fromName }, to: { id: o.to, name: o.toName }, give: o.give, want: o.want, expiresAt: new Date(o.until * 1000).toISOString() }
}

export const seeOffer = async (id: string, me: Owned) => view(await find(id, me.id), me.id)

/** Yes only from the player it was made to. No from either one. Whichever comes first counts. */
export async function endOffer(id: string, me: Owned, yes: boolean) {
  const o = await find(id, me.id), r = await redis(), key = END + o.id
  if (yes && o.to !== me.id) throw new Stop("not-yours", 403)
  const set = (v: string, first: boolean) => r.set(key, v, { expiration: { type: "EX", value: KEEP_SECONDS }, ...(first ? { condition: "NX" as const } : {}) })
  if (o.until * 1000 > Date.now()) await set(yes ? "accepted" : "declined", true)
  const now = await r.get(key)
  if (!now) throw new Stop("expired", 410)
  if (now !== "accepted" || !yes) return view(o, me.id)
  // "accepted" without "done" means an earlier try got no answer. The database counts one id once, so trying again is safe.
  const bare = (l: Shown[]) => l.map(({ sku, quantity, itemId }) => ({ sku, quantity, ...(itemId ? { itemId } : {}) }))
  try { await rpc("faberland_swap", { p_ref: `swap:${o.id}`, p_from: o.from, p_to: o.to, p_give: bare(o.give), p_want: bare(o.want) }) } catch (e) {
    if (e instanceof Refused) await set("failed", false)
    throw e
  }
  await set("done", false)
  return view(o, me.id)
}
