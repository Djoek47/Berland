import { fail, json, takeTry, visitor } from "@/lib/http"
import { seeAsk } from "@/lib/nft"
import { answer } from "@/lib/player"

/** How a request stands: open, done or ended. The headset asks this while the phone signs. */
export const GET = (request: Request, { params }: { params: Promise<{ id: string }> }) => answer(async () => {
  if (!(await takeTry("nft-see", visitor(request), 900))) return fail("wait", 429)
  return json(await seeAsk((await params).id))
})
