import { fail, json, readJson, takeTry, visitor, word } from "@/lib/http"
import { answer, shown, useTicket } from "@/lib/player"

/** The host of a world asks who holds this ticket and what they own. */
export const POST = (request: Request) => answer(async () => {
  const ticket = word((await readJson(request))?.ticket, 64)
  if (!/^[\w-]{32}$/.test(ticket)) return fail("bad")
  if (!(await takeTry("ticket", visitor(request), 600))) return fail("wait", 429)
  return json(shown((await useTicket(ticket)).owned))
})
