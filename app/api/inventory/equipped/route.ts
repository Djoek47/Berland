import { rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { fail, json, readJson, word } from "@/lib/http"
import { answer, ownedBy, playerFrom, shown } from "@/lib/player"

/** Wear or put away: {sku, equipped} or, for a one-off thing, {itemId, equipped}. */
export const PUT = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body || typeof body.equipped !== "boolean") return fail("bad")
  const { owned, cookies } = await playerFrom(request), sku = word(body.sku, 80)
  if (body.itemId !== undefined ? !isId(body.itemId) : !sku || sku.length > 80) return fail("bad", 400, cookies)
  await rpc("faberland_equip", { p_account: owned.id, p_sku: sku || null, p_item: body.itemId ?? null, p_on: body.equipped })
  return json(shown((await ownedBy(owned.id)) ?? owned), 200, cookies)
})
