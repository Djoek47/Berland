import { fail, json, takeTry, visitor } from "@/lib/http"
import { answer, startLink } from "@/lib/player"

/** The headset asks for a code to show. */
export const POST = (request: Request) => answer(async () => ((await takeTry("link", visitor(request), 20)) ? json(await startLink()) : fail("wait", 429)))
