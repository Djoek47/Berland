import { fail, json } from "@/lib/http"
import { hasPrintify, published, signed } from "@/lib/printify"
import { byPrintify, show } from "@/lib/shop"
import { SITE_URL } from "@/lib/site"

/** Printify tells us here when an order moves or a product is published. We only take the number from it and ask Printify itself for the rest. */
export async function POST(request: Request) {
  const text = await request.text()
  if (!hasPrintify() || !signed(text, request.headers.get("x-pfy-signature"))) return fail("signature", 401)
  let e: { type?: string; resource?: { id?: string | number } }
  try { e = JSON.parse(text) } catch { return fail("bad") }
  const id = String(e.resource?.id ?? ""), type = e.type ?? ""
  if (!/^[\w.-]{1,64}$/.test(id)) return fail("bad")
  try {
    if (type.startsWith("order:")) await byPrintify(id)
    if (type === "product:publish:started") { await show(id, true); await published(id, `${SITE_URL}/shop?item=${id}`) }
    if (type === "product:deleted") await show(id, false)
    return json({ received: true })
  } catch (x) { console.error("Printify message failed:", x instanceof Error ? x.message : x); return fail("down", 500) }
}
