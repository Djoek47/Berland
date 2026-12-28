// Who is playing. The website knows people by their sign-in cookie. The game shows a pass, sent as "Authorization: Bearer <pass>".
// A pass names the account, never the wallet, so a wallet that moves takes its things along at once.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto"
import { accountsOpen, whoIs } from "@/lib/auth"
import { Down, Refused, dbOpen, rpc } from "@/lib/db"
import { fail } from "@/lib/http"
import { hasRedis, redis } from "@/lib/redis"

export const PASS_SECONDS = 12 * 3600, LINK_SECONDS = 600, TICKET_SECONDS = 120
export type Thing = { sku: string; name: string; kind: string; tradable: boolean; equipped: boolean; listed?: number | boolean }
type Made = { itemId: string; state: unknown; room?: number; nft?: string | null; inside?: string | null; laidIn?: string | null }
export type Owned = { id: string; user: string | null; name: string | null; wallet: string | null; status: string; items: (Thing & { quantity: number })[]; uniqueItems: (Thing & Made)[]; waiting?: { sku: string; name: string; kind: string; quantity: number }[]; syncedAt?: string | null }
export type Player = { owned: Owned; cookies: string[] }

const secret = () => { const v = process.env.PASS_SECRET ?? ""; return v.length >= 32 ? v : null }
/** False until every setting is there. The routes then answer 503 "closed". */
export const playersOpen = () => accountsOpen() && dbOpen() && hasRedis() && secret() !== null

/** An answer to give as it is. */
export class Stop extends Error { constructor(public code: string, public status: number, public cookies: string[] = []) { super(code) } }

const REASONS: [RegExp, string, number][] = [
  [/sold out/, "sold-out", 409], [/listed for sale/, "listed", 409], [/too many (open orders|listings)/, "too-many", 409], [/order expired/, "expired", 410], [/payment too old/, "too-slow", 410], [/already on its way/, "paying", 409], [/no dollar account/, "seller-account", 409],
  [/lives in a wallet/, "in-wallet", 409], [/nft not ready/, "not-ready", 409], [/is packed/, "packed", 409], [/does not fit/, "no-room", 409], [/rented until/, "rented", 409],
  [/not owned|does not hold/, "not-owned", 409], [/wallet not linked/, "no-wallet", 409], [/not active/, "suspended", 403], [/cannot be exchanged/, "not-tradable", 409],
  [/unknown item/, "unknown-item", 404], [/already has a wallet/, "has-wallet", 409], [/another account/, "email", 409], [/different move/, "id-used", 409],
]

/** Runs a route. Turns every refusal into {"error": code} and never shows what went wrong inside. */
export async function answer(run: () => Promise<Response>): Promise<Response> {
  if (!playersOpen()) return fail("closed", 503)
  try { return await run() } catch (e) {
    if (e instanceof Stop) return fail(e.code, e.status, e.cookies)
    if (e instanceof Refused) { const [, code, status] = REASONS.find(([re]) => re.test(e.message)) ?? [0, "bad", 400] as const; return fail(code, status) }
    if (!(e instanceof Down)) console.error("Player route:", e instanceof Error ? e.message : "failed")
    return fail("down", 503)
  }
}

const sign = (body: string) => createHmac("sha256", secret()!).update(`faberland-pass-2.${body}`).digest()

export function issuePass(owned: Owned): string {
  const body = Buffer.from(JSON.stringify({ acc: owned.id, usr: owned.user, sid: randomBytes(8).toString("hex"), exp: Math.floor(Date.now() / 1000) + PASS_SECONDS })).toString("base64url")
  return `f2.${body}.${sign(body).toString("base64url")}`
}

function readPass(pass: string): { acc: string; usr: string } | null {
  const [kind, body, mark, extra] = pass.split(".")
  if (kind !== "f2" || !body || !mark || extra !== undefined) return null
  const given = Buffer.from(mark, "base64url"), right = sign(body)
  if (given.length !== right.length || !timingSafeEqual(given, right)) return null
  const c = JSON.parse(Buffer.from(body, "base64url").toString())
  return c.exp * 1000 > Date.now() ? c : null
}

export const ownedBy = (account: string) => rpc<Owned | null>("faberland_owned", { p_account: account })

const active = (owned: Owned | null, cookies: string[] = []): Player => {
  if (!owned) throw new Stop("login", 401, cookies)
  if (owned.status !== "active") throw new Stop("suspended", 403, cookies)
  return { owned, cookies }
}

/** The player behind a game's pass. */
export async function fromPass(request: Request): Promise<Player> {
  const c = readPass((request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim())
  if (!c) throw new Stop("login", 401)
  const owned = await ownedBy(c.acc)
  // The wallet moved to someone else's email since: the earlier owner's headset is out.
  if (owned?.user !== c.usr) throw new Stop("login", 401)
  return active(owned)
}

/** The player behind the website's sign-in. Their account is made on the first visit. */
export async function fromSite(request: Request): Promise<Player & { email: string }> {
  const { user, cookies } = await whoIs(request)
  if (!user) throw new Stop("login", 401, cookies)
  return { ...active(await ownedBy(await rpc<string>("faberland_sign_in", { p_user: user.id, p_email: user.email, p_name: user.name || null })), cookies), email: user.email }
}

/** Either one. The cart can use this too: key it on owned.id. */
export const playerFrom = (request: Request) => (request.headers.has("authorization") ? fromPass(request) : fromSite(request))

/** What a player, or a host they joined, may see. The email and the sign-in id stay here. */
export const shown = (o: Owned) => ({ player: { id: o.id, name: o.name ?? "" }, wallet: o.wallet ?? "", canOwn: o.wallet !== null, items: o.items, uniqueItems: o.uniqueItems, ...(o.waiting ? { waiting: o.waiting, asOf: o.syncedAt ?? null } : {}) })

// ---------- connecting a headset: it shows a code, the signed-in person types it on the website
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", BY_CODE = "faberland:link:code:", BY_DEVICE = "faberland:link:device:", TICKET = "faberland:ticket:"

export async function startLink() {
  const r = await redis(), deviceCode = randomBytes(24).toString("base64url"), userCode = [...randomBytes(8)].map((b) => LETTERS[b % 32]).join("")
  await r.set(BY_DEVICE + deviceCode, "pending", { expiration: { type: "EX", value: LINK_SECONDS } })
  await r.set(BY_CODE + userCode, deviceCode, { expiration: { type: "EX", value: LINK_SECONDS } })
  return { deviceCode, userCode, expiresIn: LINK_SECONDS }
}

export async function approveLink(code: string, account: string): Promise<boolean> {
  const r = await redis(), device = await r.getDel(BY_CODE + code)
  return device !== null && (await r.set(BY_DEVICE + device, account, { expiration: { type: "EX", value: LINK_SECONDS }, condition: "XX" })) === "OK"
}

/** "pending", the account once, or null when the code ran out or was already used. */
export async function pollLink(device: string): Promise<string | null> {
  const r = await redis(), v = await r.get(BY_DEVICE + device)
  return v === null || v === "pending" ? v : r.getDel(BY_DEVICE + device)
}

// ---------- joining someone's world: the host gets a ticket that works once, never the player's pass
export async function makeTicket(o: Owned) {
  const ticket = randomBytes(24).toString("base64url")
  await (await redis()).set(TICKET + ticket, JSON.stringify([o.id, o.user]), { expiration: { type: "EX", value: TICKET_SECONDS } })
  return { ticket, expiresIn: TICKET_SECONDS }
}

export async function useTicket(ticket: string): Promise<Player> {
  const v = await (await redis()).getDel(TICKET + ticket)
  if (!v) throw new Stop("expired", 410)
  const [account, user] = JSON.parse(v), owned = await ownedBy(account)
  if (owned?.user !== user) throw new Stop("expired", 410)
  return active(owned)
}
