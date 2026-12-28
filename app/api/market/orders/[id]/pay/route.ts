import { fail, json, readJson, takeTry, visitor } from "@/lib/http"
import { finish, start } from "@/lib/market"
import { answer } from "@/lib/player"

/** {} gives the payment to sign. {transaction, blockhash} sends it back signed. Only the wallet the order was made for can sign it. */
export const POST = (request: Request, { params }: { params: Promise<{ id: string }> }) => answer(async () => {
  const body = await readJson(request), { id } = await params
  if (!body) return fail("bad")
  if (!(await takeTry("pay", visitor(request), 60)) || !(await takeTry("pay-order", id, 40))) return fail("wait", 429)
  if (body.transaction === undefined) return json(await start(id))
  if (typeof body.transaction !== "string" || body.transaction.length > 4000 || typeof body.blockhash !== "string" || !/^\w{32,44}$/.test(body.blockhash)) return fail("bad")
  return json(await finish(id, body.transaction, body.blockhash))
})
