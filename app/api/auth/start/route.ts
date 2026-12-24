import { PENDING, accountsOpen, sendCode } from "@/lib/auth"
import { fail, isEmail, json, readJson, setCookie, takeTry, visitor, word } from "@/lib/http"

export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  if (!accountsOpen()) return fail("closed", 503)
  const email = word(body.email, 200).toLowerCase(), signup = body.mode === "signup", name = word(body.name, 100).slice(0, 100)
  if (!isEmail(email)) return fail("email")
  if (!(await takeTry("code", visitor(request))) || !(await takeTry("code-to", email, 5))) return fail("wait", 429)
  const sent = await sendCode(email, signup, name)
  return sent === "sent" ? json({ ok: true }, 200, [setCookie(PENDING, email, 900)]) : fail(sent, sent === "wait" ? 429 : 502)
}
