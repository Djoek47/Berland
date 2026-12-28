import { fail, json, readJson, takeTry } from "@/lib/http"
import { askTo } from "@/lib/nft"
import { answer, playerFrom } from "@/lib/player"

/** Ask to move your own things: {do: "send", itemId, to: a player's id or a Solana address}, {do: "pack", items: [ids], in: id} or {do: "unpack", items, in}.
 *  The answer has `approve`, the page where the owner's wallet says yes. Selling starts at /api/market/listings. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  if (!(await takeTry("nft-ask", owned.id, 60))) return fail("wait", 429, cookies)
  return json(await askTo(owned, body), 200, cookies)
})
