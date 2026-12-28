// The owner's advert page: check, approve, send back, hide, show again, change, add. Behind INBOX_PASSWORD.
import { randomUUID } from "node:crypto"
import { CHECKS, STYLE, esc, isUuid, ownerPage, readSend, readVersion } from "@/lib/ads-core"
import { adsOpen, overview, owner, say } from "@/lib/ads"
import { Refused, rpc } from "@/lib/db"
import { PRIVATE, sameSite, takeTry, visitor } from "@/lib/http"

const page = (body: string, status = 200) => new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Faberland adverts</title><style>${STYLE}</style><main>${body}</main>`,
  { status, headers: { ...PRIVATE, "Content-Type": "text/html; charset=utf-8" } })
const login = (note = "", status = 200) => page(`<h1>Adverts</h1><form class="in" method="post"><label for="p">Inbox password</label><input id="p" name="password" type="password" autocomplete="current-password" required>${note && `<p role="alert">${esc(note)}</p>`}<button>Open</button></form>`, status)
const problem = (text: string, status = 400) => page(`<h1>Adverts</h1><p role="alert" class="note">That didn't work: ${esc(text)}</p><p><a href="/adverts">Back</a></p>`, status)
// Only these words come back through the address, so nobody can put their own text on this page.
const DONE = { approve: "Approved.", send_back: "Sent back.", hide: "Hidden.", unhide: "Showing again.", change: "The change waits for your check below.", add: "Added. It waits for your check below." } as const
const go = (done?: keyof typeof DONE, cookie?: string) => new Response(null, { status: 303, headers: { ...PRIVATE, Location: done ? `/adverts?done=${done}` : "/adverts", ...(cookie ? { "Set-Cookie": cookie } : {}) } })

export async function GET(request: Request) {
  if (!owner.open()) return page("<h1>Adverts</h1><p>Set INBOX_PASSWORD in Vercel to open this page.</p>", 503)
  if (!owner.has(request)) return login()
  if (!adsOpen()) return page("<h1>Adverts</h1><p>Set SUPABASE_URL and SUPABASE_SERVICE_KEY in Vercel, and run db/006_adverts.sql once in Supabase.</p>", 503)
  const done = new URL(request.url).searchParams.get("done") ?? ""
  try { return page(ownerPage(await overview(), randomUUID(), done in DONE ? DONE[done as keyof typeof DONE] : "")) } catch (e) { return page(`<h1>Adverts</h1><p>${esc(say(e))}</p>`, 502) }
}

export async function POST(request: Request) {
  if (!sameSite(request)) return new Response("Forbidden", { status: 403 })
  if (!owner.open()) return go()
  const form = await request.formData().catch(() => new FormData()), get = (k: string) => { const v = form.get(k); return typeof v === "string" ? v : "" }
  if (form.has("password")) {
    if (!(await takeTry("adverts", visitor(request)))) return login("Too many tries. Wait 15 minutes.", 429)
    return owner.matches(get("password").slice(0, 200)) ? go(undefined, owner.cookie()) : login("That password is not right.", 401)
  }
  if (!owner.has(request)) return login()
  if (!adsOpen()) return go()
  try {
    if (form.has("add")) {
      const s = readSend(get, (await overview()).panels.map((p) => p.id))
      if ("error" in s) return problem(s.error)
      await rpc("faberland_ad_send", { p_id: s.id, p_panel: s.panel, p_advertiser: s.advertiser, p_contact: s.contact, p_version: s.version, p_starts: s.starts, p_weeks: s.weeks, p_own: s.own })
      return go("add")
    }
    const [action, id] = (["approve", "send_back", "hide", "unhide", "change"] as const).map((k) => [k, get(k)] as const).find(([, v]) => v) ?? ["", ""]
    if (!action || !isUuid(id)) return go()
    if (action === "change") {
      const v = readVersion(get)
      if ("error" in v) return problem(v.error)
      await rpc("faberland_ad_change", { p_id: id, p_version: v.version })
      return go("change")
    }
    if (action === "approve" && !CHECKS.every(([k]) => get(`check-${k}`) === "yes")) return problem("Tick every box of the check before approving.")
    await rpc("faberland_ad_decide", { p_id: id, p_action: action, p_by: get("by").trim().slice(0, 60), p_reason: get("reason").trim().slice(0, 240) || null })
    return go(action)
  } catch (e) { return problem(say(e), e instanceof Refused ? 400 : 502) }
}
