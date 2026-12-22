import { getShop } from "@/lib/commerce/shop"
import { redisClient } from "@/lib/commerce/redisStores"
import { pollOnce } from "@/lib/commerce/watch"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

// Vercel cron (see vercel.json): picks up crypto purchases and sends paid merch orders to Printify.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 })
  }
  const { chain, commerce } = await getShop()
  const key = "faberland:watch:nextBlock"
  const r = process.env.REDIS_URL ? await redisClient(process.env.REDIS_URL) : undefined
  const from = BigInt((r && (await r.get(key))) || process.env.START_BLOCK || "0")
  const next = await pollOnce(chain, commerce, from)
  if (r) await r.set(key, next.toString())
  return Response.json({ from: from.toString(), next: next.toString() })
}
