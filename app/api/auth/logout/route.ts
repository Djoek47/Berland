import { signOut } from "@/lib/auth"
import { fail, json, sameSite } from "@/lib/http"

export async function POST(request: Request) {
  if (!sameSite(request)) return fail("bad", 403)
  return json({ ok: true }, 200, await signOut(request))
}
