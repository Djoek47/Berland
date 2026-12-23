import { PRIVATE_HEADERS, buildUrl, hasSession, testerPassword } from "@/lib/testers"

export const dynamic = "force-dynamic"

export function GET(request: Request) {
  const password = testerPassword()
  const url = buildUrl()
  const allowed = password !== null && url !== null && hasSession(request, password)
  return new Response(null, {
    status: allowed ? 302 : 303,
    headers: {
      ...PRIVATE_HEADERS,
      "Referrer-Policy": "no-referrer",
      Location: allowed ? url : "/testers",
    },
  })
}
