import { rpc } from "@/lib/db"
import { isId } from "@/lib/exchange"
import { fail, json, readJson, takeTry, word } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"
import { isWallet } from "@/lib/solana"

type Params = { params: Promise<{ id: string }> }
/** Who may enter your place. Someone else's place gives an empty list. */
export const GET = (request: Request, { params }: Params) => answer(async () => {
  const { id } = await params, { owned, cookies } = await playerFrom(request)
  if (!isId(id)) return fail("bad", 400, cookies)
  return json({ rules: await rpc("faberland_door_rules", { p_account: owned.id, p_place: id }) }, 200, cookies)
})
/** The owner changes one rule: {kind: "public"}, {kind: "guest" | "blocked" | "renter", player, until?}, {kind: "key", sku} or {kind: "collection", collection}. {on: false} takes it away. */
export const PUT = (request: Request, { params }: Params) => answer(async () => {
  const b = await readJson(request), { id } = await params, kind = word(b?.kind, 20), person = ["guest", "blocked", "renter"].includes(kind), until = b?.until === undefined ? null : new Date(String(b.until))
  if (!b || !isId(id) || !["public", "guest", "blocked", "renter", "key", "collection"].includes(kind) || (person && !isId(b.player)) || (kind === "key" && !word(b.sku, 80)) || (kind === "collection" && !isWallet(b.collection)) || (until && Number.isNaN(until.getTime()))) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  if (!(await takeTry("door", owned.id, 120))) return fail("wait", 429, cookies)
  return json({ rules: await rpc("faberland_door_set", { p_account: owned.id, p_place: id, p_kind: kind, p_who: person ? b.player : null, p_sku: kind === "key" ? word(b.sku, 80) : null, p_collection: kind === "collection" ? b.collection : null, p_until: until?.toISOString() ?? null, p_on: b.on !== false }) }, 200, cookies)
})
