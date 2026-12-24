import { fail, json, readJson, takeTry, visitor } from "@/lib/http"
import { buildUrl, testers } from "@/lib/session"

export const GET = (request: Request) => { const inside = testers.has(request); return json({ open: testers.open(), inside, ready: inside && buildUrl() !== null }) }

export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  if (!testers.open()) return fail("closed", 503)
  if (!(await takeTry("tester", visitor(request)))) return fail("wait", 429)
  if (typeof body.password !== "string" || body.password.length > 200 || !testers.matches(body.password)) return fail("wrong", 401)
  return json({ inside: true, open: true, ready: buildUrl() !== null }, 200, [testers.cookie()])
}
