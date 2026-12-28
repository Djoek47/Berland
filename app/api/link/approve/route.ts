import { fail, json, readJson, takeTry, word } from "@/lib/http"
import { answer, approveLink, fromSite } from "@/lib/player"

/** The signed-in person types the code their headset shows. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await fromSite(request), code = word(body.code, 20).toUpperCase().replace(/[\s-]/g, "")
  if (!(await takeTry("link-code", owned.id, 10))) return fail("wait", 429, cookies)
  return /^[A-Z2-9]{8}$/.test(code) && (await approveLink(code, owned.id)) ? json({ ok: true }, 200, cookies) : fail("link", 400, cookies)
})
