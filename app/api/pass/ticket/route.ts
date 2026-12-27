import { json } from "@/lib/http"
import { answer, fromPass, makeTicket } from "@/lib/player"

/** Before joining a world: a ticket for its host. It works once, for two minutes. */
export const POST = (request: Request) => answer(async () => json(await makeTicket((await fromPass(request)).owned)))
