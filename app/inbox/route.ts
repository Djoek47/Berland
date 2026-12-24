// The team's page: messages, rentals, and payments that need a refund. One password, INBOX_PASSWORD.
import { PRIVATE, sameSite, takeTry, visitor } from "@/lib/http"
import { hasRedis } from "@/lib/redis"
import { allRentals, refunds } from "@/lib/rentals"
import { TOPICS, deleteRequest, listRequests } from "@/lib/requests"
import { inbox } from "@/lib/session"

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const page = (body: string, status = 200) => new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Faberland inbox</title><style>
body{margin:0;background:#0a2233;color:#fff;font:16px/1.55 system-ui,sans-serif}main{max-width:860px;margin:auto;padding:40px 20px 80px}h1{font-size:34px}h2{margin-top:48px}article,form.in{background:#143349;border-radius:16px;padding:20px 24px;margin:14px 0}article p{white-space:pre-wrap;overflow-wrap:anywhere}small{color:#a9c2d0}a{color:#ffc62e}input{font:inherit;padding:12px;border-radius:10px;border:0;width:100%;box-sizing:border-box;margin:8px 0 14px}button{font:inherit;padding:10px 18px;border-radius:99px;border:0;background:#ffc62e;cursor:pointer}article button{background:#ffffff22;color:#fff}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:8px 6px;border-top:1px solid #ffffff22;overflow-wrap:anywhere}</style><main>${body}</main>`,
  { status, headers: { ...PRIVATE, "Content-Type": "text/html; charset=utf-8" } })
const go = (cookie?: string) => new Response(null, { status: 303, headers: { ...PRIVATE, Location: "/inbox", ...(cookie ? { "Set-Cookie": cookie } : {}) } })
const login = (note = "", status = 200) => page(`<h1>Team inbox</h1><form class="in" method="post"><label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" required>${note && `<p role="alert">${note}</p>`}<button>Open</button></form>`, status)

export async function GET(request: Request) {
  if (!inbox.open()) return page("<h1>Team inbox</h1><p>Set INBOX_PASSWORD in Vercel to open this page.</p>", 503)
  if (!inbox.has(request)) return login()
  if (!hasRedis()) return page("<h1>Team inbox</h1><p>Set REDIS_URL in Vercel. Messages and rentals are kept there.</p>", 503)
  try {
    const [messages, rentals, owed] = await Promise.all([listRequests(), allRentals(), refunds()])
    const day = (s: number) => new Date(s * 1000).toISOString().slice(0, 10)
    return page(`<h1>Team inbox</h1>${owed.length ? `<h2>Refund these payments</h2><p>The space was already taken. Find them in Stripe.</p><ul>${owed.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
<h2>Messages (${messages.length})</h2>${messages.map((m) => `<article><b>${esc(TOPICS[m.topic] ?? m.topic)}</b><br><small>${esc(m.name)}, <a href="mailto:${esc(encodeURIComponent(m.email).replace("%40", "@"))}">${esc(m.email)}</a>, ${esc(m.at.slice(0, 16).replace("T", " "))} UTC${m.via === "ai" ? ", through an AI assistant" : ""}</small><p>${esc(m.message)}</p><form method="post"><input type="hidden" name="delete" value="${esc(m.id)}"><button>Delete</button></form></article>`).join("") || "<p>No messages yet.</p>"}
<h2>Rentals (${rentals.length})</h2>${rentals.length ? `<table><tr><th>Space</th><th>Email</th><th>Until</th></tr>${rentals.sort((a, b) => a.space - b.space).map((r) => `<tr><td>${r.space}</td><td>${esc(r.email)}</td><td>${day(r.until)}</td></tr>`).join("")}</table>` : "<p>No space is rented.</p>"}`)
  } catch { return page("<h1>Team inbox</h1><p>The store of messages did not answer. Try again in a minute.</p>", 502) }
}

export async function POST(request: Request) {
  if (!sameSite(request)) return new Response("Forbidden", { status: 403 })
  if (!inbox.open()) return go()
  const form = await request.formData().catch(() => new FormData()), id = String(form.get("delete") ?? "")
  if (id) { if (inbox.has(request) && /^[0-9a-f-]{36}$/.test(id)) await deleteRequest(id); return go() }
  if (!(await takeTry("inbox", visitor(request)))) return login("Too many tries. Wait 15 minutes.", 429)
  return inbox.matches(String(form.get("password") ?? "").slice(0, 200)) ? go(inbox.cookie()) : login("That password is not right.", 401)
}
