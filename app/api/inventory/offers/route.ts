import { makeOffer } from "@/lib/exchange"
import { fail, json, readJson, takeTry } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"

/** Offer another player an exchange: {id, to, give: [{sku, quantity, itemId?}], want: [...]}. An empty want is a gift. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  if (!(await takeTry("offer", owned.id, 60))) return fail("wait", 429, cookies)
  return json(await makeOffer(owned, body), 200, cookies)
})
