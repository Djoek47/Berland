// Tester access for the Windows build: one shared password, set in Vercel.
//
//   TESTER_PASSWORD   at least 10 characters. Unset or shorter keeps the page closed.
//   TESTER_BUILD_URL  https link to the build. Only sent to signed-in testers.
//   REDIS_URL         optional here: counts wrong passwords across servers.
//
// Changing the password signs every tester out.

import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto"

export const COOKIE = "fl_tester"
export const SESSION_SECONDS = 12 * 60 * 60
export const MIN_PASSWORD_LENGTH = 10
export const MAX_TRIES = 8
export const WINDOW_SECONDS = 15 * 60

export function testerPassword(): string | null {
  const value = process.env.TESTER_PASSWORD ?? ""
  return value.length >= MIN_PASSWORD_LENGTH ? value : null
}

export function buildUrl(): string | null {
  try {
    const url = new URL(process.env.TESTER_BUILD_URL ?? "")
    return url.protocol === "https:" ? url.toString() : null
  } catch {
    return null
  }
}

const digest = (value: string) => createHash("sha256").update(value).digest()

export function passwordMatches(given: string, expected: string): boolean {
  return timingSafeEqual(digest(given), digest(expected))
}

let cachedKey: { password: string; key: Buffer } | null = null

function signingKey(password: string): Buffer {
  if (cachedKey?.password !== password) {
    cachedKey = { password, key: scryptSync(password, "faberland-testers-v1", 32) }
  }
  return cachedKey.key
}

const sign = (expires: string, password: string) =>
  createHmac("sha256", signingKey(password)).update(expires).digest("base64url")

export function newSession(password: string, now = Date.now()): string {
  const expires = String(Math.floor(now / 1000) + SESSION_SECONDS)
  return `${expires}.${sign(expires, password)}`
}

export function hasSession(request: Request, password: string, now = Date.now()): boolean {
  const value = (request.headers.get("cookie") ?? "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1)
  if (!value) return false
  const [expires, signature, extra] = value.split(".")
  if (!expires || !signature || extra !== undefined) return false
  if (!(Number(expires) * 1000 > now)) return false
  return timingSafeEqual(digest(signature), digest(sign(expires, password)))
}

// ---- wrong password limit ----

const memory = new Map<string, { count: number; resetAt: number }>()
let redis: Promise<any> | null = null

function redisClient(): Promise<any> | null {
  if (!process.env.REDIS_URL) return null
  redis ??= import("redis").then(async ({ createClient }) => {
    const client = createClient({
      url: process.env.REDIS_URL,
      socket: { connectTimeout: 2000, reconnectStrategy: false },
    })
    client.on("error", () => {
      redis = null
    })
    await client.connect()
    return client
  })
  return redis
}

export function visitorKey(request: Request): string {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  return `tester-tries:${digest(ip).toString("hex").slice(0, 32)}`
}

/** Counts this try before the password is checked. False means wait. */
export async function takeTry(key: string, now = Date.now()): Promise<boolean> {
  try {
    const client = await redisClient()
    if (client) {
      await client.set(key, "0", { EX: WINDOW_SECONDS, NX: true }) // the count always expires
      return (await client.incr(key)) <= MAX_TRIES
    }
  } catch {
    redis = null // fall through to this server's own count
  }
  const entry = memory.get(key)
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 })
    return true
  }
  entry.count += 1
  return entry.count <= MAX_TRIES
}

export async function clearTries(key: string): Promise<void> {
  memory.delete(key)
  try {
    await (await redisClient())?.del(key)
  } catch {
    redis = null
  }
}

/** Headers every tester response carries: never cached, never indexed. */
export const PRIVATE_HEADERS: Record<string, string> = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
}
