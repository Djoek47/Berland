import { json } from "@/lib/http"
import { mine } from "@/lib/market"
import { answer, playerFrom } from "@/lib/player"

/** What this player has for sale, bought and sold. */
export const GET = (request: Request) => answer(async () => { const { owned, cookies } = await playerFrom(request); return json(await mine(owned), 200, cookies) })
