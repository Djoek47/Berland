import { fail, json, readJson, takeTry } from "@/lib/http"
import { order } from "@/lib/market"
import { answer, playerFrom } from "@/lib/player"

/** Hold something for ten minutes: {id, listing, quantity?}. The answer has `pay`, the address to open or show as a QR code. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  if (!(await takeTry("order", owned.id, 30))) return fail("wait", 429, cookies)
  return json(await order(owned, body), 200, cookies)
})
