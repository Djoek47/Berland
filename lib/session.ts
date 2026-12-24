// A signed, 12 hour pass for one shared password (tester page, team inbox). Changing the password ends every pass.
import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto"
import { readCookie, setCookie } from "@/lib/http"

const HOURS = 12
const digest = (v: string) => createHash("sha256").update(v).digest()
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b))

export function pass(env: string, min: number, cookie: string, salt: string, path: string) {
  let cached: { from: string; key: Buffer } | null = null
  const password = () => { const v = process.env[env] ?? ""; return v.length >= min ? v : null }
  const sign = (text: string, from: string) => {
    if (cached?.from !== from) cached = { from, key: scryptSync(from, salt, 32) }
    return createHmac("sha256", cached!.key).update(text).digest("base64url")
  }
  return {
    open: () => password() !== null,
    matches: (given: string) => { const p = password(); return p !== null && same(given, p) },
    cookie: () => { const p = password()!, until = String(Math.floor(Date.now() / 1000) + HOURS * 3600); return setCookie(cookie, `${until}.${sign(until, p)}`, HOURS * 3600, path) },
    has: (request: Request) => {
      const p = password(), [until, mark, extra] = (readCookie(request, cookie) ?? "").split(".")
      return p !== null && Boolean(until && mark) && extra === undefined && Number(until) * 1000 > Date.now() && same(mark, sign(until, p))
    },
  }
}

export const testers = pass("TESTER_PASSWORD", 10, "fl_tester", "faberland-testers-v1", "/")
export const inbox = pass("INBOX_PASSWORD", 12, "fl_inbox", "faberland-inbox-v1", "/inbox")

export function buildUrl(): string | null {
  try { const u = new URL(process.env.TESTER_BUILD_URL ?? ""); return u.protocol === "https:" ? u.toString() : null } catch { return null }
}
