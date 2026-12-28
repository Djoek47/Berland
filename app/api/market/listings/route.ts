import { fail, json, readJson, takeTry } from "@/lib/http"
import { sell } from "@/lib/market"
import { answer, playerFrom } from "@/lib/player"

/** Put something up for sale: {id, sku, quantity?, itemId?, price: "12.50"}. The price is for one, in USDC. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  if (!(await takeTry("sell", owned.id, 60))) return fail("wait", 429, cookies)
  return json(await sell(owned, body), 200, cookies)
})
