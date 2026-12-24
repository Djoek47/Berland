import { accountsOpen, whoIs } from "@/lib/auth"
import { json } from "@/lib/http"
import { hasRedis } from "@/lib/redis"
import { allRentals } from "@/lib/rentals"

export async function GET(request: Request) {
  if (!accountsOpen()) return json({ user: null, open: false })
  const { user, cookies } = await whoIs(request)
  if (!user) return json({ user: null, open: true }, 200, cookies)
  let rentals: { space: number; until: number }[] | null = []
  try { if (hasRedis()) rentals = (await allRentals()).filter((r) => r.owner === user.id).map(({ space, until }) => ({ space, until })) } catch { rentals = null }
  return json({ open: true, user: { name: user.name, email: user.email }, rentals }, 200, cookies)
}
