import { accountsOpen, whoIs } from "@/lib/auth"
import { json } from "@/lib/http"
import { hasRedis } from "@/lib/redis"
import { allRentals } from "@/lib/rentals"
import { listOrders } from "@/lib/shop"

export async function GET(request: Request) {
  if (!accountsOpen()) return json({ user: null, open: false })
  const { user, cookies } = await whoIs(request)
  if (!user) return json({ user: null, open: true }, 200, cookies)
  let rentals: { space: number; until: number }[] | null = []
  try { if (hasRedis()) rentals = (await allRentals()).filter((r) => r.owner === user.id).map(({ space, until }) => ({ space, until })) } catch { rentals = null }
  let orders: { id: string; at: number; status: string; total: number; test: boolean; what: string }[] = []
  try { if (hasRedis()) orders = (await listOrders(1000)).filter((o) => o.owner === user.id).map((o) => ({ id: o.id, at: o.at, status: o.status, total: o.total, test: o.test, what: o.lines.map((l) => l.title).join(", ") })) } catch { /* the page still shows the rest */ }
  return json({ open: true, user: { name: user.name, email: user.email }, rentals, orders }, 200, cookies)
}
