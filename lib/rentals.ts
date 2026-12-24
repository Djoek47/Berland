// Renting a space: Stripe takes the payment, Redis remembers who has which space until when.
import Stripe from "stripe"
import { hasRedis, redis } from "@/lib/redis"
import { SPACES, daysOf, isTerm, type Term } from "@/lib/spaces"

const RENTALS = "faberland:rentals", PAID = "faberland:paid", REFUND = "faberland:refund", HOLD = "faberland:hold:"
const CHECKOUT_SECONDS = 31 * 60, HOLD_SECONDS = 36 * 60
export type Rental = { space: number; owner: string; email: string; term: Term; from: number; until: number }

const key = () => process.env.STRIPE_SECRET_KEY ?? ""
export const testMode = () => /^(sk|rk)_test_/.test(key())
/** Real cards stay off until RENTALS_LIVE is set to "yes" in Vercel, even with a live key. */
export const rentalsOpen = () => hasRedis() && (testMode() || (/^(sk|rk)_live_/.test(key()) && process.env.RENTALS_LIVE === "yes"))

let client: Stripe | null = null
export const stripe = () => (client ??= new Stripe(key(), { httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 1, timeout: 15_000 }))

const now = () => Math.floor(Date.now() / 1000)

export async function allRentals(): Promise<Rental[]> {
  const r = await redis(), list = Object.values(await r.hGetAll(RENTALS)).map((v) => JSON.parse(v) as Rental).filter((x) => x.until > now())
  // Rentals the earlier site kept in one list still count as taken until they end.
  const old = await r.get("faberland_plots")
  if (old) try {
    for (const p of JSON.parse(old)) {
      const until = Math.floor(Date.parse(p.rentalEndDate ?? "") / 1000)
      if (p.isSold && until > now() && !list.some((x) => x.space === p.id)) list.push({ space: Number(p.id), owner: "earlier-site", email: String(p.userEmail ?? ""), term: "month", from: 0, until })
    }
  } catch { /* unreadable old list: ignore */ }
  return list
}

/** Keeps a space for one person while they pay. False when someone else is paying for it. */
export async function hold(space: number, owner: string): Promise<boolean> {
  const r = await redis()
  if ((await r.set(HOLD + space, owner, { expiration: { type: "EX", value: HOLD_SECONDS }, condition: "NX" })) === "OK") return true
  if ((await r.get(HOLD + space)) !== owner) return false
  await r.expire(HOLD + space, HOLD_SECONDS)
  return true
}
export async function release(space: number, owner: string) {
  const r = await redis()
  if ((await r.get(HOLD + space)) === owner) await r.del(HOLD + space)
}

// One step inside Redis, so the Stripe message and the page coming back can both run and it still counts once.
const APPLY = `
if redis.call('SISMEMBER',KEYS[2],ARGV[1])==1 then return 'again' end
local new=cjson.decode(ARGV[2]); local now=tonumber(ARGV[3]); new['from']=now; local start=now
local cur=redis.call('HGET',KEYS[1],tostring(new.space))
if cur then local c=cjson.decode(cur); if c['until']>now then
  if c.owner~=new.owner then redis.call('SADD',KEYS[2],ARGV[1]); redis.call('SADD',KEYS[3],ARGV[1]); return 'taken' end
  new['from']=c['from']; start=c['until'] end end
new['until']=start+tonumber(ARGV[4])*86400
redis.call('HSET',KEYS[1],tostring(new.space),cjson.encode(new)); redis.call('SADD',KEYS[2],ARGV[1]); return 'done'`

export type Applied = "done" | "again" | "taken" | "unpaid" | "invalid"

/** Turns a paid Stripe checkout into a rental. Everything comes from Stripe, nothing from the browser. */
export async function apply(session: Stripe.Checkout.Session): Promise<Applied> {
  if (session.payment_status !== "paid") return "unpaid"
  const m = session.metadata ?? {}, space = SPACES.get(Number(m.space)), term = m.term ?? ""
  if (m.site !== "faberland" || !space || !isTerm(term) || !m.owner) return "invalid"
  const r = await redis(), email = session.customer_details?.email ?? session.customer_email ?? ""
  const result = (await r.eval(APPLY, {
    keys: [RENTALS, PAID, REFUND],
    arguments: [session.id, JSON.stringify({ space: space.id, owner: m.owner, email, term }), String(now()), String(daysOf(term))],
  })) as Applied
  if (result === "taken") console.error("Rental: space already taken, refund needed for", session.id)
  await release(space.id, m.owner)
  return result
}

export const refunds = async () => (await redis()).sMembers(REFUND)
export { CHECKOUT_SECONDS }
