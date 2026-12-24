import { fail, json, readJson, takeTry, visitor, word } from "@/lib/http"
import { quote, shopOpen } from "@/lib/shop"

/** What the cart costs today, delivery included. */
export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  if (!shopOpen()) return fail("closed", 503)
  if (!(await takeTry("quote", visitor(request), 60))) return fail("wait", 429)
  try { const q = await quote(body.items, word(body.country, 2)); return typeof q === "string" ? fail(q, q === "gone" ? 409 : 400) : json(q) }
  catch (e) { console.error("Quote failed:", e instanceof Error ? e.message : e); return fail("down", 502) }
}
