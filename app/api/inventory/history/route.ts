import { rpc } from "@/lib/db"
import { json } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"

/** Newest first, 50 at a time. Send ?before=<next> for older ones. */
export const GET = (request: Request) => answer(async () => {
  const { owned, cookies } = await playerFrom(request), before = Number(new URL(request.url).searchParams.get("before"))
  const list = await rpc<{ id: number }[]>("faberland_history_of", { p_account: owned.id, p_before: Number.isSafeInteger(before) && before > 0 ? before : null, p_limit: 50 })
  return json({ history: list, next: list.length === 50 ? list[49].id : null }, 200, cookies)
})
