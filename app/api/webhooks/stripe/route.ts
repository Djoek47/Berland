import { fail, json } from "@/lib/http"
import { stripe } from "@/lib/pay"
import { apply, release, rentalsOpen, undo } from "@/lib/rentals"
import { isShop, moneyBack, settle } from "@/lib/shop"

/** Stripe tells us here when a checkout is paid or runs out, for rentals and for the shop. Same address as before. */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, sign = request.headers.get("stripe-signature")
  if (!secret || !sign || !process.env.STRIPE_SECRET_KEY) return fail("closed", 503)
  let event
  try { event = await stripe().webhooks.constructEventAsync(await request.text(), sign, secret) } catch { return fail("signature") }
  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const s = event.data.object
      if (isShop(s)) await settle(s)
      else if (rentalsOpen()) await apply(s)
      else if (s.metadata?.site === "faberland") return fail("closed", 503)
    }
    if (event.type === "checkout.session.expired" && event.data.object.metadata?.site === "faberland" && event.data.object.metadata.space) await release(Number(event.data.object.metadata.space), event.data.object.metadata.owner)
    // A full refund, or a payment the buyer's bank is taking back. Turn both events on in Stripe for this address.
    const back = event.type === "charge.refunded" ? (event.data.object.refunded ? "refund" : null) : event.type === "charge.dispute.created" ? "dispute" : null
    if (back && (event.type === "charge.refunded" || event.type === "charge.dispute.created")) {
      const p = event.data.object.payment_intent, payment = typeof p === "string" ? p : p?.id
      const [s] = payment ? (await stripe().checkout.sessions.list({ payment_intent: payment, limit: 1 })).data : []
      if (s) { if (isShop(s)) await moneyBack(s, back); else await undo(s) }
    }
    return json({ received: true })
  } catch (e) { console.error("Stripe message failed:", e instanceof Error ? e.message : e); return fail("down", 500) } // Stripe tries again
}
