import { PENDING, checkCode } from "@/lib/auth"
import { fail, json, readCookie, readJson, takeTry, visitor, word } from "@/lib/http"

export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const email = readCookie(request, PENDING), code = word(body.code, 20).replace(/\s/g, "")
  if (!email) return fail("expired", 410)
  if (!/^\d{6,10}$/.test(code)) return fail("code")
  if (!(await takeTry("verify", visitor(request))) || !(await takeTry("verify-for", email))) return fail("wait", 429)
  const done = await checkCode(email, code)
  return done ? json({ ok: true, name: done.user.name }, 200, done.cookies) : fail("code")
}
