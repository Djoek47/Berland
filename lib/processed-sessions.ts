// Remembers which Stripe Checkout sessions were already turned into rentals, so the webhook and the
// dashboard's fallback can't both apply the same payment (a renewal would otherwise be added twice).
const memory = new Set<string>()
let client: any = null

async function redis() {
  if (!process.env.REDIS_URL) return null
  if (!client) {
    const { createClient } = await import("redis")
    client = createClient({ url: process.env.REDIS_URL })
    client.on("error", (e: unknown) => console.error("processed-sessions redis error", e))
    await client.connect()
  }
  return client
}

/** Returns true the first time a session id is claimed, false every time after. */
export async function claimStripeSession(sessionId: string): Promise<boolean> {
  const r = await redis()
  if (!r) {
    if (memory.has(sessionId)) return false
    memory.add(sessionId)
    return true
  }
  const ok = await r.set(`faberland:stripe_session:${sessionId}`, "1", { NX: true, EX: 60 * 60 * 24 * 400 })
  return ok === "OK"
}

/** Gives a claim back when applying the payment failed, so a retry can apply it. */
export async function releaseStripeSession(sessionId: string): Promise<void> {
  const r = await redis()
  if (!r) {
    memory.delete(sessionId)
    return
  }
  await r.del(`faberland:stripe_session:${sessionId}`)
}
