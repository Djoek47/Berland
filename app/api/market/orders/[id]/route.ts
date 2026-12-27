import { fail, json, readJson, takeTry, visitor } from "@/lib/http"
import { cancel, look } from "@/lib/market"
import { answer, playerFrom } from "@/lib/player"

type With = { params: Promise<{ id: string }> }
/** How an order is doing. The long random address is the key, so a phone can pay for a headset without signing in. */
export const GET = (request: Request, { params }: With) => answer(async () => ((await takeTry("look", visitor(request), 1200)) ? json(await look((await params).id)) : fail("wait", 429)))

/** {cancel: true} from the buyer, before anything is paid. */
export const POST = (request: Request, { params }: With) => answer(async () => {
  if ((await readJson(request))?.cancel !== true) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  return json(await cancel(owned, (await params).id), 200, cookies)
})
