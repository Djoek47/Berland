// Sign up and log in with an emailed code, through the Faberland Supabase project.
// SUPABASE_URL and SUPABASE_ANON_KEY in Vercel. Plain HTTP calls, no extra package.
import { readCookie, setCookie } from "@/lib/http"

const ACCESS = "fl_access", REFRESH = "fl_refresh"
export const PENDING = "fl_email"
export type User = { id: string; email: string; name: string }

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, ""), key = process.env.SUPABASE_ANON_KEY
  return url?.startsWith("https://") && key ? { url, key } : null
}
export const accountsOpen = () => config() !== null

async function call(path: string, body?: unknown, token?: string): Promise<{ ok: boolean; status: number; data: any }> {
  const c = config()
  if (!c) return { ok: false, status: 503, data: null }
  try {
    const r = await fetch(`${c.url}/auth/v1${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: { apikey: c.key, Authorization: `Bearer ${token ?? c.key}`, "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
    return { ok: r.ok, status: r.status, data: await r.json().catch(() => null) }
  } catch { return { ok: false, status: 502, data: null } }
}

const clear = () => [setCookie(ACCESS, "", 0), setCookie(REFRESH, "", 0)]
const keep = (d: any) => [setCookie(ACCESS, String(d.access_token), Number(d.expires_in) || 3600), setCookie(REFRESH, String(d.refresh_token), 30 * 86400)]
// Only an address that was proved by a code counts. Without this, one wrong switch in Supabase would let people sign in as an address they typed.
const toUser = (u: any): User | null => (u?.id && u?.email && u?.email_confirmed_at ? { id: String(u.id), email: String(u.email), name: String(u.user_metadata?.name ?? "").slice(0, 100) } : null)

/** Emails a code. The answer never says whether the address has an account. */
export async function sendCode(email: string, signup: boolean, name: string): Promise<"sent" | "wait" | "down"> {
  const r = await call("/otp", { email, create_user: signup, data: signup && name ? { name } : undefined })
  return r.status === 429 ? "wait" : r.status >= 500 ? "down" : "sent"
}

export async function checkCode(email: string, token: string): Promise<{ user: User; cookies: string[] } | null> {
  const r = await call("/verify", { type: "email", email, token }), user = r.ok && r.data?.access_token ? toUser(r.data.user) : null
  return user ? { user, cookies: [...keep(r.data), setCookie(PENDING, "", 0)] } : null
}

/** Who is signed in. Renews an old sign-in by itself, so send `cookies` back with the answer. */
export async function whoIs(request: Request): Promise<{ user: User | null; cookies: string[] }> {
  const access = readCookie(request, ACCESS), refresh = readCookie(request, REFRESH)
  if (access) {
    const r = await call("/user", undefined, access)
    if (r.ok) return { user: toUser(r.data), cookies: [] }
    if (r.status >= 500) return { user: null, cookies: [] }
  }
  if (!refresh) return { user: null, cookies: access ? clear() : [] }
  const r = await call("/token?grant_type=refresh_token", { refresh_token: refresh }), user = r.ok ? toUser(r.data?.user) : null
  if (user) return { user, cookies: keep(r.data) }
  return { user: null, cookies: r.status >= 500 ? [] : clear() }
}

export async function signOut(request: Request): Promise<string[]> {
  const access = readCookie(request, ACCESS)
  if (access) await call("/logout?scope=local", {}, access)
  return clear()
}
