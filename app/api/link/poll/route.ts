import { fail, json, readJson, word } from "@/lib/http"
import { answer, issuePass, ownedBy, pollLink, shown } from "@/lib/player"

/** The headset asks every few seconds whether its code was accepted. The pass is given once. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request), device = word(body?.deviceCode, 64)
  if (!/^[\w-]{32}$/.test(device)) return fail("bad")
  const account = await pollLink(device)
  if (account === "pending") return json({ status: "pending" })
  const owned = account ? await ownedBy(account) : null
  if (!owned || owned.status !== "active") return fail("expired", 410)
  const { player, wallet, canOwn } = shown(owned)
  return json({ status: "ok", pass: issuePass(owned), wallet, player, canOwn })
})
