import { rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { isGameServer } from "@/lib/game"
import { fail, json, readJson } from "@/lib/http"
import { answer } from "@/lib/player"

/** The game server saves how a one-off thing looks now, such as a car's paint: {player, itemId, state}. */
export const PUT = (request: Request) => answer(async () => {
  if (!isGameServer(request)) return fail("forbidden", 403)
  const b = await readJson(request)
  if (!b || !isId(b.player) || !isId(b.itemId) || !b.state || typeof b.state !== "object" || Array.isArray(b.state)) return fail("bad")
  await rpc("faberland_save_state", { p_account: b.player, p_item: b.itemId, p_state: b.state })
  return json({ ok: true })
})
