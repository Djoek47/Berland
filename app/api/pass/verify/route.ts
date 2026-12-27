import { isId } from "@/lib/exchange"
import { fail, json, readJson, takeTry, visitor, word } from "@/lib/http"
import { doors, fresh, nftsOpen } from "@/lib/nft"
import { answer, shown, useTicket } from "@/lib/player"

/** The host of a world asks who holds this ticket and what they own. With {places: [ids]} also which of those doors open for them. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request), ticket = word(body?.ticket, 64), places = body?.places ?? []
  if (!/^[\w-]{32}$/.test(ticket) || !Array.isArray(places) || places.length > 50 || !places.every(isId)) return fail("bad")
  if (!(await takeTry("ticket", visitor(request), 600))) return fail("wait", 429)
  const owned = await fresh((await useTicket(ticket)).owned, "known")
  return json({ ...shown(owned), ...(nftsOpen() ? { doors: await doors(owned, places.map((p) => p.toLowerCase())) } : {}) })
})
