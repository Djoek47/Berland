// The team's page: messages, rentals, clothing orders, what the shop shows, and payments that need a refund. One password, INBOX_PASSWORD.
import { PRIVATE, sameSite, takeTry, visitor } from "@/lib/http"
import { hasRedis } from "@/lib/redis"
import { EARLIER, allRentals, freeEarlier, refunds } from "@/lib/rentals"
import { TOPICS, deleteRequest, listRequests } from "@/lib/requests"
import { teamView } from "@/lib/market"
import { nftsOpen } from "@/lib/nft"
import { testMode } from "@/lib/pay"
import { autoPrint, connect, hasPrintify, hookSecret } from "@/lib/printify"
import { inbox } from "@/lib/session"
import { type Order, listOrders, lostOrders, refresh, retry, shopOpen, show, stock } from "@/lib/shop"
import { SITE_URL } from "@/lib/site"

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const page = (body: string, status = 200) => new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Faberland inbox</title><style>
body{margin:0;background:#0a2233;color:#fff;font:16px/1.55 system-ui,sans-serif}main{max-width:860px;margin:auto;padding:40px 20px 80px}h1{font-size:34px}h2{margin-top:48px}article,form.in{background:#143349;border-radius:16px;padding:20px 24px;margin:14px 0}article p{white-space:pre-wrap;overflow-wrap:anywhere}small{color:#a9c2d0}a{color:#ffc62e}input{font:inherit;padding:12px;border-radius:10px;border:0;width:100%;box-sizing:border-box;margin:8px 0 14px}button{font:inherit;padding:10px 18px;border-radius:99px;border:0;background:#ffc62e;cursor:pointer}article button{background:#ffffff22;color:#fff}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:8px 6px;border-top:1px solid #ffffff22;overflow-wrap:anywhere}</style><main>${body}</main>`,
  { status, headers: { ...PRIVATE, "Content-Type": "text/html; charset=utf-8" } })
const usd = (c: number) => `$${(c / 100).toFixed(2)}`, act = (name: string, value: string, label: string) => `<form method="post"><input type="hidden" name="${name}" value="${esc(value)}"><button>${label}</button></form>`
const SAY: Record<Order["status"], string> = { waiting: "Not paid", paid: "Paid, not at Printify yet", sent: "At Printify, waiting to be printed", printing: "Being printed", shipped: "On its way", delivered: "Delivered", cancelled: "Cancelled", help: "Needs you" }

/** The clothing part. Its own try, so a quiet Printify never hides the messages. */
async function clothes(day: (s: number) => string) {
  if (!hasPrintify()) return "<h2>Clothing shop</h2><p>Set PRINTIFY_API_TOKEN and PRINTIFY_SHOP_ID in Vercel to connect your Printify store.</p>"
  const [orders, lost] = await Promise.all([listOrders(), lostOrders()]), out = [`<h2>Orders (${orders.length})</h2>`]
  if (lost.length) out.push(`<p><b>Paid, but the order was not found. Refund these in Stripe:</b></p><ul>${lost.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`)
  out.push(...orders.map((o) => `<article><b>${esc(SAY[o.status])}${o.test ? " (test payment)" : ""}</b><br><small>${day(o.at)}, ${esc(o.email ?? "")}, order ${o.id.slice(0, 8)}, ${esc(o.country)}</small><p>${o.lines.map((l) => `${l.quantity} x ${esc(l.title)}, ${esc(l.label)}`).join("\n")}</p><p>Paid ${usd(o.total)}${o.cost ? `. Printify charges ${usd(o.cost)}, so ${usd(o.total - o.cost)} is left before Stripe's fee` : ""}.${o.back ? `\n${o.back === "refund" ? "You gave this money back." : "The buyer's bank is taking this money back. Answer it in Stripe."}${o.printify ? " Cancel it in Printify if it is not printed yet." : " It will not be printed."}` : ""}${o.note ? `\n${esc(o.note)}` : ""}</p>${o.status === "paid" && !o.test && !o.back ? act("retry", o.id, "Send to Printify again") : o.printify && !["delivered", "cancelled"].includes(o.status) ? act("check", o.id, "Check with Printify") : ""}</article>`))
  if (!orders.length) out.push("<p>No orders yet.</p>")
  out.push(`<h2>What the shop shows</h2><p>${shopOpen() ? (testMode() ? "Open in test mode. Test payments are never sent to Printify." : "Open, with real cards.") : "Closed for buying. Products you show can still be looked at."} ${autoPrint() ? "Paid orders go to print by themselves." : "Paid orders wait in Printify for your approval, as long as your Printify store is set to manual approval."}</p>`)
  try {
    const list = await stock()
    out.push(list.length ? `<table><tr><th>Product</th><th>Price</th><th>Least left after printing</th><th></th></tr>${list.map((p) => `<tr><td>${esc(p.title)}<br><small>${p.variants} sizes and colours on sale</small></td><td>${p.variants ? (p.low === p.high ? usd(p.low) : `${usd(p.low)} to ${usd(p.high)}`) : ""}</td><td>${p.variants ? usd(p.left) : ""}</td><td>${act(p.shown ? "hide" : "show", p.id, p.shown ? "Hide" : "Show in shop")}</td></tr>`).join("")}</table><p><small>Prices come from Printify. "Left" is the price minus printing, before delivery and Stripe's fee.</small></p>` : "<p>Your Printify store has no products yet.</p>")
    out.push(hookSecret() ? act("connect", "1", "Have Printify send updates here") : "<p>Set PRINTIFY_WEBHOOK_SECRET (16 characters or more) in Vercel to get updates from Printify by themselves. Without it, orders are checked when someone opens them.</p>")
  } catch (e) { out.push(`<p>Printify did not answer: ${esc(e instanceof Error ? e.message : "unknown")}</p>`) }
  return out.join("")
}
/** The crypto part. Its own try as well, so a quiet Solana never hides the rest. */
async function crypto() {
  try {
    const v = await teamView()
    if (!v) return "<h2>Crypto market</h2><p>Closed. It opens in test mode with SOLANA_RPC_URL, SOLANA_FEE_KEY and MARKET_TREASURY in Vercel.</p>"
    return `<h2>Crypto market (test money)</h2><p>${nftsOpen() ? "Property is made as NFTs. " : "NFTs are off: set NFTS_OPEN to yes in Vercel, once db/005_nfts.sql is in the database. "}The wallet that pays Solana's costs has ${v.left.toFixed(4)} SOL left.${v.low ? ` <b>Refill it soon:</b> ${esc(v.address)}` : ""}</p>${v.stuck.length ? `<p><b>Paid, or maybe paid, but not delivered for ten minutes.</b> Something needs a look:</p><ul>${v.stuck.map((x) => `<li>order ${esc(x)}</li>`).join("")}</ul>` : ""}${v.lost.length ? `<p><b>Money that came in without an order that was delivered.</b> Look it up, then send it back from your own wallet.</p>${v.lost.map((x) => `<article class="stray"><b>${esc(x.came.join(", "))}</b><br><small>${x.at ? new Date(x.at * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC" : ""}${x.order ? `, order ${esc(x.order)}` : ", sent by hand"}</small><p>${esc(x.tx)}</p></article>`).join("")}` : "<p>Every payment that came in belongs to a delivered order.</p>"}`
  } catch { return "<h2>Crypto market</h2><p>Solana or the database did not answer. Try again in a minute.</p>" }
}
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
<h2>Rentals (${rentals.length})</h2>${rentals.length ? `<table><tr><th>Space</th><th>Email</th><th>Until</th></tr>${rentals.sort((a, b) => a.space - b.space).map((r) => `<tr><td>${r.space}</td><td>${esc(r.email)}</td><td>${day(r.until)}${r.test ? " (test payment)" : ""}${r.owner === EARLIER ? `<br><small>From the earlier site, where anyone could do this without paying.</small>${act("free", String(r.space), "Free this space")}` : ""}</td></tr>`).join("")}</table>` : "<p>No space is rented.</p>"}
${await crypto()}
${await clothes(day)}`)
  } catch { return page("<h1>Team inbox</h1><p>The store of messages did not answer. Try again in a minute.</p>", 502) }
}

export async function POST(request: Request) {
  if (!sameSite(request)) return new Response("Forbidden", { status: 403 })
  if (!inbox.open()) return go()
  const form = await request.formData().catch(() => new FormData()), id = String(form.get("delete") ?? "")
  if (id) { if (inbox.has(request) && /^[0-9a-f-]{36}$/.test(id)) await deleteRequest(id); return go() }
  const free = Number(form.get("free") ?? 0)
  if (free) { if (inbox.has(request) && hasRedis() && Number.isInteger(free)) await freeEarlier(free); return go() }
  const press = (["show", "hide", "retry", "check", "connect"] as const).map((k) => [k, String(form.get(k) ?? "")] as const).find(([, v]) => v)
  if (press) {
    if (!inbox.has(request) || !hasRedis() || !hasPrintify()) return go()
    const [what, v] = press
    try {
      if ((what === "show" || what === "hide") && /^[0-9a-f]{24}$/i.test(v)) await show(v, what === "show")
      if (what === "retry") await retry(v)
      if (what === "check") await refresh(v, true)
      if (what === "connect" && hookSecret()) await connect(SITE_URL)
    } catch (e) { return page(`<h1>Team inbox</h1><p>That did not work: ${esc(e instanceof Error ? e.message : "unknown")}</p><p><a href="/inbox">Back</a></p>`, 502) }
    return go()
  }
  if (!(await takeTry("inbox", visitor(request)))) return login("Too many tries. Wait 15 minutes.", 429)
  return inbox.matches(String(form.get("password") ?? "").slice(0, 200)) ? go(inbox.cookie()) : login("That password is not right.", 401)
}
