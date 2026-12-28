import { fail, json, readJson } from "@/lib/http"
import { takeDown } from "@/lib/market"
import { answer, playerFrom } from "@/lib/player"

/** {end: true} takes your listing down. */
export const POST = (request: Request, { params }: { params: Promise<{ id: string }> }) => answer(async () => {
  if ((await readJson(request))?.end !== true) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  return json(await takeDown(owned, (await params).id), 200, cookies)
})
