import { json } from "@/lib/http"
import { answer, playerFrom, shown } from "@/lib/player"

export const GET = (request: Request) => answer(async () => {
  const { owned, cookies } = await playerFrom(request)
  return json(shown(owned), 200, cookies)
})
