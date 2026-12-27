import { json } from "@/lib/http"
import { fresh } from "@/lib/nft"
import { answer, playerFrom, shown } from "@/lib/player"

export const GET = (request: Request) => answer(async () => {
  const { owned, cookies } = await playerFrom(request)
  return json(shown(await fresh(owned, "all")), 200, cookies)
})
