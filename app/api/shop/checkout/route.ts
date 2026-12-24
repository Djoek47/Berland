import { accountsOpen, whoIs } from "@/lib/auth"
import { fail, json, readJson, takeTry, visitor, word } from "@/lib/http"
import { checkout, quote, shopOpen } from "@/lib/shop"

/** Starts a payment on Stripe's page. No account needed; signed-in people find the order in their account. */
export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  if (!shopOpen()) return fail("closed", 503)
  if (!(await takeTry("buy", visitor(request), 15))) return fail("wait", 429)
  try {
    const q = await quote(body.items, word(body.country, 2))
    if (typeof q === "string") return fail(q, q === "gone" ? 409 : 400)
    if (q.total !== Number(body.total)) return json({ error: "changed", ...q }, 409)
    const { user, cookies } = accountsOpen() ? await whoIs(request) : { user: null, cookies: [] }
    const site = request.headers.get("origin") ?? new URL(request.url).origin
    return json({ url: await checkout(q, site, user) }, 200, cookies)
  } catch (e) { console.error("Shop checkout failed:", e instanceof Error ? e.message : e); return fail("down", 502) }
}
