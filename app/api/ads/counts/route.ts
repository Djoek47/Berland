import { readCounts } from "@/lib/ads-core"
import { adsAnswer } from "@/lib/ads"
import { rpc } from "@/lib/db"
import { isGameServer } from "@/lib/game"
import { fail, json, readJson } from "@/lib/http"

/** The game server adds what it counted since its last batch: {batch, lines: [{advert, looks, peeks, visits}]}. Totals only, never who. */
export const POST = (request: Request) => adsAnswer(async () => {
  if (!isGameServer(request)) return fail("forbidden", 403)
  const c = readCounts(await readJson(request, 40_000))
  if (!c) return fail("bad")
  const r = await rpc<{ repeated: boolean; unknown: string[] }>("faberland_ad_count", { p_batch: c.batch, p_lines: c.lines })
  return json({ ok: true, repeated: r.repeated, unknown: r.unknown })
})
