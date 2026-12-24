import { fail, json, readJson, takeTry, visitor, word } from "@/lib/http"
import { stripe } from "@/lib/pay"
import { forBuyer, isShop, readOrder, refresh, settle, shopOpen } from "@/lib/shop"

/** Where an order is. Its long number is the key to it. Right after paying, also asks Stripe in case its message is late. */
export async function POST(request: Request) {
  const body = await readJson(request), id = word(body?.id, 40), paid = word(body?.paid, 200)
  if (!(await takeTry("order", visitor(request), 60))) return fail("wait", 429)
  try {
    if (/^cs_[A-Za-z0-9_]+$/.test(paid) && shopOpen()) {
      const s = await stripe().checkout.sessions.retrieve(paid)
      if (isShop(s) && s.metadata?.order === id) await settle(s).catch(() => {}) // kept as paid; tried again later
    }
    const o = (await refresh(id).catch(() => null)) ?? (await readOrder(id))
    return o ? json(forBuyer(o)) : fail("none", 404)
  } catch (e) { console.error("Order failed:", e instanceof Error ? e.message : e); return fail("down", 502) }
}
