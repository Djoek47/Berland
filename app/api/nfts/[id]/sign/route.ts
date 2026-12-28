import { fail, json, readJson, takeTry } from "@/lib/http"
import { finishAsk, startAsk } from "@/lib/nft"
import { answer } from "@/lib/player"

/** {} gives what the owner's wallet has to sign. {transaction, blockhash} brings it back signed. No sign-in: only that wallet's signature counts. */
export const POST = (request: Request, { params }: { params: Promise<{ id: string }> }) => answer(async () => {
  const body = await readJson(request), { id } = await params
  if (!body) return fail("bad")
  if (!(await takeTry("nft-sign", id, 40))) return fail("wait", 429)
  if (body.transaction === undefined) return json(await startAsk(id))
  if (typeof body.transaction !== "string" || body.transaction.length > 4000 || typeof body.blockhash !== "string" || !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(body.blockhash)) return fail("bad")
  return json(await finishAsk(id, body.transaction, body.blockhash))
})
