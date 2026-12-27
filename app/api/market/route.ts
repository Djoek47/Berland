import { json, takeTry, visitor, fail } from "@/lib/http"
import { shelf } from "@/lib/market"
import { answer } from "@/lib/player"

/** What is for sale: ?sku= ?kind= ?before=<next>. Open to anyone. */
export const GET = (request: Request) => answer(async () => ((await takeTry("market", visitor(request), 600)) ? json(await shelf(new URL(request.url).searchParams)) : fail("wait", 429)))
