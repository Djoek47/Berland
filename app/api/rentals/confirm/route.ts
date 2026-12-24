import { whoIs } from "@/lib/auth"
import { fail, json, readJson, word } from "@/lib/http"
import { apply, rentalsOpen, stripe } from "@/lib/rentals"

/** When the visitor comes back from paying: asks Stripe itself, in case its own message is late. */
export async function POST(request: Request) {
  const body = await readJson(request), id = word(body?.session, 200)
  if (!/^cs_[A-Za-z0-9_]+$/.test(id) || !rentalsOpen()) return fail("bad")
  const { user, cookies } = await whoIs(request)
  if (!user) return fail("login", 401, cookies)
  try {
    const session = await stripe().checkout.sessions.retrieve(id)
    if (session.metadata?.owner !== user.id) return fail("bad", 403, cookies)
    const result = await apply(session)
    return json({ result, space: Number(session.metadata?.space) }, 200, cookies)
  } catch (e) { console.error("Confirm failed:", e instanceof Error ? e.message : e); return fail("down", 502, cookies) }
}
