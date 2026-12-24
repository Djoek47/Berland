import { json } from "@/lib/http"
import { hasRedis } from "@/lib/redis"
import { allRentals, rentalsOpen, testMode } from "@/lib/rentals"

/** Which spaces are taken. Never says by whom. */
export async function GET() {
  try { return json({ taken: hasRedis() ? (await allRentals()).map((r) => r.space) : [], open: rentalsOpen(), test: testMode() }) }
  catch { return json({ taken: [], open: false, test: testMode() }) }
}
