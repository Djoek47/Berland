import { PRIVATE } from "@/lib/http"
import { buildUrl, testers } from "@/lib/session"

export const GET = (request: Request) => {
  const url = testers.has(request) ? buildUrl() : null
  return new Response(null, { status: url ? 302 : 303, headers: { ...PRIVATE, "Referrer-Policy": "no-referrer", Location: url ?? "/testers" } })
}
