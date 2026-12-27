import { rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { isGameServer, isReward } from "@/lib/game"
import { fail, json, readJson, word } from "@/lib/http"
import { answer } from "@/lib/player"

/** The game server gives a reward or takes one away: {id, player, action: "grant" | "remove", sku, quantity?, itemId?, reason}. */
export const POST = (request: Request) => answer(async () => {
  if (!isGameServer(request)) return fail("forbidden", 403)
  const b = await readJson(request), id = word(b?.id, 80), sku = word(b?.sku, 80), reason = word(b?.reason, 100), quantity = b?.quantity ?? 1
  if (!b || !/^[\w.:-]{1,80}$/.test(id) || !isId(b.player) || !["grant", "remove"].includes(b.action as string) || !sku || !reason || reason.length > 100 ||
    !Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > 1000 || (b.itemId !== undefined && !isId(b.itemId))) return fail("bad")
  if (!isReward(sku)) return fail("not-a-reward", 403)
  const first = await rpc<boolean>("faberland_give", { p_ref: `game:${b.player.toLowerCase()}:${id}`, p_account: b.player, p_action: b.action, p_sku: sku, p_quantity: quantity, p_item: b.itemId ?? null, p_reason: reason, p_actor: "game" })
  return json({ ok: true, repeated: !first })
})
