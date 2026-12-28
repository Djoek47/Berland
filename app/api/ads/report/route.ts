import { isUuid } from "@/lib/ads-core"
import { reporter } from "@/lib/ads"
import { Refused, rpc } from "@/lib/db"
import { fail, json, readJson, takeTry } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"

/** A player reports an advert: {advert}. The third different player hides it until the owner looks. Only a hash of who is kept. */
export const POST = (request: Request) => answer(async () => {
  const { owned, cookies } = await playerFrom(request), b = await readJson(request)
  if (!b || !isUuid(b.advert)) return fail("bad", 400, cookies)
  if (!(await takeTry("ad-report", owned.id, 20, 3600))) return fail("wait", 429, cookies)
  const r = await rpc<{ hidden: boolean }>("faberland_ad_report", { p_id: b.advert.toLowerCase(), p_who: reporter(owned.id, b.advert.toLowerCase()) }).catch((e) => {
    if (e instanceof Refused && /unknown advert/.test(e.message)) return null
    throw e
  })
  if (!r) return fail("unknown-advert", 404, cookies)
  return json({ ok: true, hidden: r.hidden }, 200, cookies)
})
