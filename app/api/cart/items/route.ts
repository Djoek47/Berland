import { put, view } from "@/lib/cart"
import { fail, json, readJson, takeTry } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"

const CODES = { bad: 400, "unknown-item": 404, variant: 400, full: 409 } as const
/** POST adds, PUT sets how many (0 takes it out): {sku, variant, quantity}. Both answer the whole cart. */
const change = (how: "add" | "set") => (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  if (!(await takeTry("cart", owned.id, 400))) return fail("wait", 429, cookies)
  const no = await put(owned, body, how)
  return no ? fail(no, CODES[no], cookies) : json(await view(owned), 200, cookies)
})
export const POST = change("add"), PUT = change("set")
