import { rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { fail, json, readJson } from "@/lib/http"
import { answer, ownedBy, playerFrom, shown } from "@/lib/player"

/** Lay a thing in your chest, garage or house, in the game only: {itemId, in: id or null}. Instant and free. It does not go along when the chest is sold: that is "pack". */
export const PUT = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body || !isId(body.itemId) || (body.in !== null && !isId(body.in))) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  await rpc("faberland_lay", { p_account: owned.id, p_item: body.itemId, p_in: body.in })
  return json(shown((await ownedBy(owned.id)) ?? owned), 200, cookies)
})
