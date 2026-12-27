import { endOffer, seeOffer } from "@/lib/exchange"
import { fail, json, readJson } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"

type With = { params: Promise<{ id: string }> }

export const GET = (request: Request, { params }: With) => answer(async () => {
  const { owned, cookies } = await playerFrom(request)
  return json(await seeOffer((await params).id, owned), 200, cookies)
})

/** {accept: true} from the player it was made to, or {accept: false} from either. */
export const POST = (request: Request, { params }: With) => answer(async () => {
  const body = await readJson(request)
  if (typeof body?.accept !== "boolean") return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  return json(await endOffer((await params).id, owned, body.accept), 200, cookies)
})
