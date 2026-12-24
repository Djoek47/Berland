import { fail, json, readJson, takeTry, visitor } from "@/lib/http"
import { readRequest, requestsOpen, saveRequest } from "@/lib/requests"

export async function POST(request: Request) {
  const body = await readJson(request)
  if (!body) return fail("bad")
  if (!requestsOpen()) return fail("closed", 503)
  if (body.website) return json({ ok: true }) // a field people never see: only programs fill it in
  const data = readRequest(body)
  if (!data) return fail("missing")
  if (!(await takeTry("form", visitor(request)))) return fail("wait", 429)
  return (await saveRequest(data, "form")) ? json({ ok: true }) : fail("down", 502)
}
