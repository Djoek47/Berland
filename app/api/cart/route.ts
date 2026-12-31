import { empty, view } from "@/lib/cart"
import { fail, json, sameSite } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"

export const dynamic = "force-dynamic"
/** The cart of the signed-in person, or of the player whose pass the game sends. */
export const GET = (request: Request) => answer(async () => {
  const { owned, cookies } = await playerFrom(request)
  return json(await view(owned), 200, cookies)
})
export const DELETE = (request: Request) => answer(async () => {
  if (!sameSite(request)) return fail("bad")
  const { owned, cookies } = await playerFrom(request)
  await empty(owned)
  return json(await view(owned), 200, cookies)
})
