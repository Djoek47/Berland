import { json, fail } from "@/lib/http"
import { apply, release, rentalsOpen, stripe } from "@/lib/rentals"

/** Stripe tells us here when a checkout is paid or runs out. Same address as before. */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, sign = request.headers.get("stripe-signature")
  if (!secret || !sign || !rentalsOpen()) return fail("closed", 503)
  let event
  try { event = await stripe().webhooks.constructEventAsync(await request.text(), sign, secret) } catch { return fail("signature") }
  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") await apply(event.data.object)
    if (event.type === "checkout.session.expired" && event.data.object.metadata?.site === "faberland") await release(Number(event.data.object.metadata.space), event.data.object.metadata.owner)
    return json({ received: true })
  } catch (e) { console.error("Stripe message failed:", e instanceof Error ? e.message : e); return fail("down", 500) } // Stripe tries again
}
