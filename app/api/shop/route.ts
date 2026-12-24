import { json } from "@/lib/http"
import { testMode } from "@/lib/pay"
import { catalog, countries, shopOpen } from "@/lib/shop"

export const dynamic = "force-dynamic"
export async function GET() {
  const more = { open: shopOpen(), test: testMode(), countries: countries() }
  try { return json({ ...more, products: await catalog() }) }
  catch (e) { console.error("Shop:", e instanceof Error ? e.message : e); return json({ error: "down" }, 502) }
}
