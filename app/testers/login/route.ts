import {
  COOKIE,
  PRIVATE_HEADERS,
  SESSION_SECONDS,
  clearTries,
  newSession,
  passwordMatches,
  takeTry,
  testerPassword,
  visitorKey,
} from "@/lib/testers"

export const dynamic = "force-dynamic"

const back = (query = "", cookie?: string) => {
  const headers = new Headers({ ...PRIVATE_HEADERS, Location: `/testers${query}` })
  if (cookie) headers.set("Set-Cookie", cookie)
  return new Response(null, { status: 303, headers })
}

export async function POST(request: Request) {
  const password = testerPassword()
  if (!password) return back()

  const key = visitorKey(request)
  if (!(await takeTry(key))) return back("?e=wait")

  let given = ""
  try {
    given = String((await request.formData()).get("password") ?? "")
  } catch {
    return back("?e=wrong")
  }
  if (!passwordMatches(given, password)) return back("?e=wrong")

  await clearTries(key)
  return back(
    "",
    `${COOKIE}=${newSession(password)}; Path=/testers; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=Lax`,
  )
}
