// Renting a space: Stripe takes the payment, Redis remembers who has which space until when.
import type Stripe from "stripe"
import { payable, stripe, testMode } from "@/lib/pay"
import { redis } from "@/lib/redis"
import { SPACES, daysOf, isTerm, type Term } from "@/lib/spaces"

const RENTALS = "faberland:rentals", PAID = "faberland:paid", REFUND = "faberland:refund", UNDONE = "faberland:undone", FREED = "faberland:earlier:freed", HOLD = "faberland:hold:", HOLDS = "faberland:holds:"
const CHECKOUT_SECONDS = 31 * 60, HOLD_SECONDS = 36 * 60, MAX_HOLDS = 3
export const EARLIER = "earlier-site"
export type Rental = { space: number; owner: string; email: string; term: Term; from: number; until: number; test?: boolean }

/** Real cards stay off until RENTALS_LIVE is set to "yes" in Vercel, even with a live key. */
export const rentalsOpen = () => payable("RENTALS_LIVE")

const now = () => Math.floor(Date.now() / 1000)

/** A space rented with test money stops counting the day real cards are switched on. */
const counts = (x: Rental) => !x.test || testMode()

export async function allRentals(): Promise<Rental[]> {
  const r = await redis(), list = Object.values(await r.hGetAll(RENTALS)).map((v) => JSON.parse(v) as Rental).filter((x) => x.until > now() && counts(x))
  // Rentals the earlier site kept in one list still count as taken until they end.
  const old = await r.get("faberland_plots")
  if (old) try {
    const freed = new Set(await r.sMembers(FREED))
    for (const p of JSON.parse(old)) {
      if (freed.has(String(p.id))) continue
      const until = Math.floor(Date.parse(p.rentalEndDate ?? "") / 1000)
      if (p.isSold && until > now() && !list.some((x) => x.space === p.id)) list.push({ space: Number(p.id), owner: EARLIER, email: String(p.userEmail ?? ""), term: "month", from: 0, until })
    }
  } catch { /* unreadable old list: ignore */ }
  return list
}

/** The earlier site let anyone mark a space as rented without paying, so the team can free one it does not know. */
export const freeEarlier = async (space: number) => void (await (await redis()).sAdd(FREED, String(space)))

// KEYS: the space's hold, this person's holds. ARGV: person, space, now, seconds, most at once.
const TAKE = `
local by=redis.call('GET',KEYS[1]); if by and by~=ARGV[1] then return 'held' end
redis.call('ZREMRANGEBYSCORE',KEYS[2],'-inf',ARGV[3])
if not redis.call('ZSCORE',KEYS[2],ARGV[2]) and redis.call('ZCARD',KEYS[2])>=tonumber(ARGV[5]) then return 'many' end
redis.call('SET',KEYS[1],ARGV[1],'EX',ARGV[4]); redis.call('ZADD',KEYS[2],ARGV[3]+ARGV[4],ARGV[2]); redis.call('EXPIRE',KEYS[2],ARGV[4]); return 'yes'`
const LEAVE = `if redis.call('GET',KEYS[1])==ARGV[1] then redis.call('DEL',KEYS[1]) end; redis.call('ZREM',KEYS[2],ARGV[2]); return 1`

/** Keeps a space for one person while they pay. "held": someone else is paying for it. "many": this person already keeps three without paying. */
export async function hold(space: number, owner: string): Promise<"yes" | "held" | "many"> {
  return (await (await redis()).eval(TAKE, { keys: [HOLD + space, HOLDS + owner], arguments: [owner, String(space), String(now()), String(HOLD_SECONDS), String(MAX_HOLDS)] })) as "yes" | "held" | "many"
}
export async function release(space: number, owner: string) {
  await (await redis()).eval(LEAVE, { keys: [HOLD + space, HOLDS + owner], arguments: [owner, String(space)] })
}

// One step inside Redis, so the Stripe message and the page coming back can both run and it still counts once.
const APPLY = `
if redis.call('SISMEMBER',KEYS[2],ARGV[1])==1 then return 'again' end
local new=cjson.decode(ARGV[2]); local now=tonumber(ARGV[3]); new['from']=now; local start=now
local cur=redis.call('HGET',KEYS[1],tostring(new.space))
if cur then local c=cjson.decode(cur); if c['until']>now and (new.test or not c.test) then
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
    arguments: [session.id, JSON.stringify({ space: space.id, owner: m.owner, email, term, ...(session.livemode ? {} : { test: true }) }), String(now()), String(daysOf(term))],
  })) as Applied
  if (result === "taken") console.error("Rental: space already taken, refund needed for", session.id)
  await release(space.id, m.owner)
  return result
}

// KEYS: rentals, paid, refund list, undone. ARGV: payment, space, owner, days, now.
const UNDO = `
redis.call('SADD',KEYS[2],ARGV[1])
if redis.call('SADD',KEYS[4],ARGV[1])==0 then return 'again' end
if redis.call('SREM',KEYS[3],ARGV[1])==1 then return 'owed' end
if ARGV[6]=='0' then return 'none' end
local cur=redis.call('HGET',KEYS[1],ARGV[2]); if not cur then return 'none' end
local c=cjson.decode(cur); if c.owner~=ARGV[3] then return 'none' end
c['until']=c['until']-tonumber(ARGV[4])*86400
if c['until']<=tonumber(ARGV[5]) then redis.call('HDEL',KEYS[1],ARGV[2]) else redis.call('HSET',KEYS[1],ARGV[2],cjson.encode(c)) end
return 'done'`

/** The money went back (a full refund) or the bank is taking it back (a dispute): the time that payment bought goes too, once. */
export async function undo(session: Stripe.Checkout.Session): Promise<"done" | "again" | "owed" | "none"> {
  const m = session.metadata ?? {}, term = m.term ?? ""
  if (m.site !== "faberland" || !m.space || !m.owner || !isTerm(term)) return "none"
  const r = await redis(), counted = await r.sIsMember(PAID, session.id)
  return (await r.eval(UNDO, { keys: [RENTALS, PAID, REFUND, UNDONE], arguments: [session.id, String(Number(m.space)), m.owner, String(daysOf(term)), String(now()), counted ? "1" : "0"] })) as "done" | "again" | "owed" | "none"
}

export const refunds = async () => (await redis()).sMembers(REFUND)
export { CHECKOUT_SECONDS, stripe, testMode }
