import { fail, json, readJson, takeTry } from "@/lib/http"
import { answer, fromSite } from "@/lib/player"
import { walletText } from "@/lib/wallet"

/** {wallet}: the text for that wallet to sign, which ties it to the signed-in account. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies, email } = await fromSite(request)
  if (!(await takeTry("wallet", owned.id, 20))) return fail("wait", 429, cookies)
  if (owned.wallet && owned.wallet !== body.wallet) return fail("has-wallet", 409, cookies)
  const made = await walletText(request.headers.get("host") ?? "faberland.online", owned.id, email.replace(/^(.)[^@]*/, "$1***"), body.wallet)
  return made ? json(made, 200, cookies) : fail("wallet", 400, cookies)
})
