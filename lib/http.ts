// Shared by every route: answers, cookies, same-site check, try limits.
import { createHash } from "node:crypto"
import { hasRedis, redis } from "@/lib/redis"

export const PRIVATE = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" }

export function json(body: unknown, status = 200, cookies: string[] = []) {
  const headers = new Headers({ "Content-Type": "application/json", ...PRIVATE })
  for (const c of cookies) headers.append("Set-Cookie", c)
  return new Response(JSON.stringify(body), { status, headers })
}

export const fail = (error: string, status = 400, cookies: string[] = []) => json({ error }, status, cookies)

export const setCookie = (name: string, value: string, seconds: number, path = "/") =>
  `${name}=${encodeURIComponent(value)}; HttpOnly; Secure; SameSite=Lax; Path=${path}; Max-Age=${seconds}`

export function readCookie(request: Request, name: string): string | null {
  const part = (request.headers.get("cookie") ?? "").split(";").map((p) => p.trim()).find((p) => p.startsWith(`${name}=`))
  if (!part) return null
  try { return decodeURIComponent(part.slice(name.length + 1)) } catch { return null }
}

/** False when another website is making the visitor's browser send this. */
export function sameSite(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return request.headers.get("sec-fetch-site") !== "cross-site"
  try { return new URL(origin).host === (request.headers.get("host") ?? new URL(request.url).host) } catch { return false }
}

/** The JSON a page sent, or null when it is missing, too long, or not from this site. */
export async function readJson(request: Request, max = 12_000): Promise<Record<string, unknown> | null> {
  if (!sameSite(request)) return null
  const text = await request.text().catch(() => "")
  if (!text || text.length > max) return null
  try { const v = JSON.parse(text); return v && typeof v === "object" && !Array.isArray(v) ? v : null } catch { return null }
}

export const word = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "")
export const isEmail = (v: string) => v.length <= 200 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v)

const hash = (v: string) => createHash("sha256").update(v).digest("hex").slice(0, 32)
export const visitor = (request: Request) =>
  hash(request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown")

const memory = new Map<string, { count: number; until: number }>()

// One step inside Redis: a counter always has an end, so nobody can be locked out for good.
const COUNT = `local n=redis.call('INCR',KEYS[1]); if redis.call('TTL',KEYS[1])<0 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n`

/** Counts one try before it is allowed. False means wait 15 minutes. */
export async function takeTry(kind: string, who: string, max = 8, seconds = 900): Promise<boolean> {
  const key = `tries:${kind}:${hash(who)}`
  if (hasRedis()) {
    try {
      return Number(await (await redis()).eval(COUNT, { keys: [key], arguments: [String(seconds)] })) <= max
    } catch { /* fall back to this server's own count */ }
  }
  const now = Date.now(), entry = memory.get(key)
  if (!entry || entry.until <= now) { memory.set(key, { count: 1, until: now + seconds * 1000 }); return true }
  return ++entry.count <= max
}
