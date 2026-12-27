import { whoIs } from "@/lib/auth"
import { fail, json, readJson, takeTry, word } from "@/lib/http"
import { CHECKOUT_SECONDS, allRentals, hold, release, rentalsOpen, stripe } from "@/lib/rentals"
import { SPACES, daysOf, isTerm, total } from "@/lib/spaces"

export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  if (!rentalsOpen()) return fail("closed", 503)
  const space = SPACES.get(Number(body.space)), term = word(body.term, 10)
  if (!space || !isTerm(term)) return fail("bad")
  const { user, cookies } = await whoIs(request)
  if (!user) return fail("login", 401, cookies)
  if (!(await takeTry("checkout", user.id, 12))) return fail("wait", 429, cookies)
  try {
    const current = (await allRentals()).find((r) => r.space === space.id)
    if (current ? current.owner !== user.id : !space.listed) return fail("taken", 409, cookies)
    const kept = await hold(space.id, user.id)
    if (kept !== "yes") return fail(kept, 409, cookies)
    const site = request.headers.get("origin") ?? new URL(request.url).origin, length = `${daysOf(term)} days`
    try {
      const session = await stripe().checkout.sessions.create({
        mode: "payment",
        customer_email: user.email,
        line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: total(space, term), product_data: { name: `Faberland space ${space.id}, ${length}`, description: `${space.district} District. One payment for ${length}. It does not renew by itself.` } } }],
        metadata: { site: "faberland", space: String(space.id), term, owner: user.id },
        expires_at: Math.floor(Date.now() / 1000) + CHECKOUT_SECONDS,
        success_url: `${site}/account?paid={CHECKOUT_SESSION_ID}`,
        cancel_url: `${site}/map?space=${space.id}`,
      })
      return json({ url: session.url }, 200, cookies)
    } catch (e) { await release(space.id, user.id); throw e }
  } catch (e) { console.error("Checkout failed:", e instanceof Error ? e.message : e); return fail("down", 502, cookies) }
}
