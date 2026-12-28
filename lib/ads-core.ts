// The advert panels without the database: what a version may hold, the check, the counts the game sends, and the owner's page.
// No imports, so test/adverts-core.mjs can run it with Node alone. The rules are in faberland/ads/PRICES_AND_CHECK.md.

export type Version = { picture: string; kind: "picture" | "clip"; store: string; destination: string; product: string | null; light: [number, number, number] | null }
export type Status = "sent" | "sent_back" | "approved" | "live" | "ended" | "hidden"
export type Totals = { looks: number; peeks: number; visits: number }
export type Advert = {
  id: string; panel: string; advertiser: string; contact: string; own: boolean; startsOn: string; weeks: number; endsOn: string; runsUntil: string
  price: number; status: Status; draft: Version | null; draftState: "waiting" | "sent_back" | null; shown: Version | null; checkedBy: string | null
  checkedAt: string | null; sentBack: string | null; hiddenWhy: string | null; credit: number; sentAt: string; reports: number; total: Totals; days: (Totals & { day: string })[]
}
export type Panel = { id: string; egg: string; place: string; size: "walk" | "drive" | "fly"; inHub: boolean; opening: boolean; week: number }
export type Overview = { today: string; panels: Panel[]; adverts: Advert[] }

/** The check from PRICES_AND_CHECK.md. Every box is ticked before an advert is approved. */
export const CHECKS: [string, string, string][] = [
  ["who", "Who", "The advertiser is a real person or business, and confirms that the picture is theirs to use"],
  ["true", "True", "Prices, discounts and claims are right today, and the thing can be bought"],
  ["leads", "Leads where it says", "You walked, flew or drove through it yourself and landed in front of that store or product"],
  ["looks", "Looks like an advert", "Nothing copies a Faberland portal, menu, warning or message. The ADVERT sign stays uncovered"],
  ["children", "Not for children", "It isn't aimed at children. Quebec bans commercial advertising aimed at under-13s"],
  ["allowed", "Allowed", "No sexual content, hate, violence, weapons, drugs, tobacco, alcohol, gambling, crypto or investment offers, or politics"],
  ["calm", "Comfortable in a headset", "No flashing, no fast zoom, no shaking"],
  ["readable", "Readable", "Words sit inside the gold line of the template and can be read from 15 m"],
  ["quiet", "Quiet", "A clip lasts 15 s at most and is silent until the player is within 3 m"],
]
export const SIZES = { walk: "Walk-in", drive: "Drive-in", fly: "Fly-in" } as const
export const FILES = { walk: "1536 x 2560 pixels", drive: "2496 x 1536 pixels", fly: "2496 x 1536 pixels" } as const
const SAY: Record<Status, string> = { sent: "Waiting for your check", sent_back: "Sent back", approved: "Approved, starts later", live: "Showing", ended: "Ended", hidden: "Hidden" }

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim() : "").slice(0, max + 1)
const isDay = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v + "T00:00:00Z")) && new Date(v + "T00:00:00Z").toISOString().startsWith(v)
export const isUuid = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)

/** A colour as "1, 0.62, 0.22" or "#ff9e38". Empty means the panels' warm light. */
export function readLight(v: string): [number, number, number] | null | undefined {
  const s = v.trim()
  if (!s) return null
  const hex = /^#?([0-9a-f]{6})$/i.exec(s)
  if (hex) return [0, 2, 4].map((i) => Math.round((parseInt(hex[1].slice(i, i + 2), 16) / 255) * 100) / 100) as [number, number, number]
  const parts = s.split(/[\s,]+/).map(Number)
  return parts.length === 3 && parts.every((n) => Number.isFinite(n) && n >= 0 && n <= 1) ? (parts as [number, number, number]) : undefined
}

/** A version from a form or JSON. An error names the field. */
export function readVersion(get: (key: string) => unknown): { version: Version } | { error: string } {
  const picture = text(get("picture"), 500), kind = text(get("kind"), 10) || "picture", store = text(get("store"), 60), destination = text(get("destination"), 200)
  const product = text(get("product"), 120), light = readLight(typeof get("light") === "string" ? (get("light") as string) : "")
  let url: URL | null = null
  try { url = new URL(picture) } catch { /* below */ }
  if (!url || url.protocol !== "https:" || picture.length > 500 || /[\s<>"']/.test(picture)) return { error: "The picture needs an https address." }
  if (kind !== "picture" && kind !== "clip") return { error: "The kind is a picture or a clip." }
  if (!store || store.length > 60) return { error: "The store's name on the plate needs 1 to 60 characters." }
  if (!destination || destination.length > 200) return { error: "Say where the door leads: the store or product, 1 to 200 characters." }
  if (product.length > 120) return { error: "The product has 120 characters at most." }
  if (light === undefined) return { error: "The light colour is three numbers from 0 to 1, or a colour like #ff9e38." }
  return { version: { picture, kind, store, destination, product: product || null, light } }
}

export type Send = { id: string; panel: string; advertiser: string; contact: string; version: Version; starts: string; weeks: number; own: boolean }
/** A new advert from the owner's form. The price is never taken from here: the database sets it. */
export function readSend(get: (key: string) => unknown, panels: string[]): Send | { error: string } {
  const id = text(get("id"), 36), panel = text(get("panel"), 40), advertiser = text(get("advertiser"), 120), contact = text(get("contact"), 200)
  const starts = text(get("starts"), 10), weeks = Number(text(get("weeks"), 2)), own = get("own") === "yes" || get("own") === true
  if (!isUuid(id)) return { error: "Open the page again and send it once more." }
  if (!panels.includes(panel)) return { error: "Pick a panel." }
  if (!advertiser || advertiser.length > 120) return { error: "Name the advertiser, 120 characters at most." }
  if (contact.length < 3 || contact.length > 200) return { error: "Give a contact for the advertiser." }
  if (!isDay(starts)) return { error: "Give the first day." }
  if (![1, 4, 13].includes(weeks)) return { error: "An advert runs for 1, 4 or 13 weeks." }
  const v = readVersion(get)
  return "error" in v ? v : { id, panel, advertiser, contact, version: v.version, starts, weeks, own }
}

export type CountLine = { advert: string; looks: number; peeks: number; visits: number }
/** What the game server sends: {batch, lines: [{advert, looks, peeks, visits}]}. Totals only, never who. */
export function readCounts(b: Record<string, unknown> | null): { batch: string; lines: CountLine[] } | null {
  const batch = text(b?.batch, 80), lines = b?.lines
  if (!/^[\w.:-]{1,80}$/.test(batch) || !Array.isArray(lines) || lines.length < 1 || lines.length > 200) return null
  const n = (v: unknown) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 1_000_000 ? (v as number) : -1)
  const out: CountLine[] = []
  for (const l of lines) {
    if (!l || typeof l !== "object" || !isUuid((l as any).advert)) return null
    const looks = n((l as any).looks ?? 0), peeks = n((l as any).peeks ?? 0), visits = n((l as any).visits ?? 0)
    if (looks < 0 || peeks < 0 || visits < 0) return null
    if ("who" in l || "player" in l || "players" in l) return null // the game must never send who looked
    out.push({ advert: ((l as any).advert as string).toLowerCase(), looks, peeks, visits })
  }
  return { batch, lines: out }
}

/** What the website shows the game for one panel: no contact, no price, no advertiser. */
export const forGame = (p: { id: string; egg: string; place: string; size: string; at: number[]; turn: number; scale: number; opening: boolean; advert: (Version & { id: string; until: string; own: boolean }) | null }) => ({
  id: p.id, egg: p.egg, place: p.place, size: p.size, at: p.at.map(Number), turn: Number(p.turn), scale: Number(p.scale), opening: p.opening,
  state: p.advert ? "approved" : "empty",
  advert: p.advert ? { id: p.advert.id, picture: p.advert.picture, kind: p.advert.kind, store: p.advert.store, destination: p.advert.destination, product: p.advert.product ?? null, light: p.advert.light ?? null, until: p.advert.until, own: p.advert.own } : null,
})

// ---------- the owner's page
export const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
export const usd = (c: number) => `$${(c / 100).toLocaleString("en-US", { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 })}`
const day = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
const hidden = (name: string, value: string) => `<input type="hidden" name="${name}" value="${esc(value)}">`

function showVersion(v: Version, before?: Version | null) {
  const changed = (k: keyof Version) => (before && JSON.stringify(before[k]) !== JSON.stringify(v[k]) ? ' class="new"' : "")
  return `<div class="version"><a href="${esc(v.picture)}" target="_blank" rel="noopener noreferrer"><img src="${esc(v.picture)}" alt="" referrerpolicy="no-referrer" loading="lazy"></a><dl>
<dt>Picture</dt><dd${changed("picture")}><a href="${esc(v.picture)}" target="_blank" rel="noopener noreferrer">${esc(v.picture)}</a> (${v.kind === "clip" ? "clip" : "picture"})</dd>
<dt>Name on the plate</dt><dd${changed("store")}>${esc(v.store)}</dd><dt>Leads to</dt><dd${changed("destination")}>${esc(v.destination)}</dd>
${v.product ? `<dt>Product</dt><dd${changed("product")}>${esc(v.product)}</dd>` : ""}${v.light ? `<dt>Light</dt><dd${changed("light")}>${v.light.join(", ")}</dd>` : ""}</dl></div>`
}
const byField = (by: string) => `<label>Checked by<input name="by" value="${esc(by)}" maxlength="60" required></label>`

function waiting(a: Advert, p: Panel | undefined, by: string) {
  const change = a.shown !== null
  return `<article id="a-${esc(a.id)}"><h3>${esc(a.advertiser)}${a.own ? " (Faberland's own)" : ""}</h3>
<p><small>${p ? `${esc(SIZES[p.size])} panel, ${esc(p.egg)}, ${esc(p.place)}` : esc(a.panel)}. ${day(a.startsOn)} to ${day(a.endsOn)}, ${a.weeks} week${a.weeks > 1 ? "s" : ""}. Price agreed ${usd(a.price)}, not charged: no payment is taken yet.<br>Contact: ${esc(a.contact)}. Sent ${esc(a.sentAt.slice(0, 16).replace("T", " "))} UTC.${p ? ` File size for this panel: ${FILES[p.size]}.` : ""}</small></p>
${change ? `<p><b>A change to an advert that is up.</b> The approved version stays up until you approve this one. New parts are marked.</p>` : ""}
${showVersion(a.draft!, a.shown)}
<form method="post" class="check">${hidden("approve", a.id)}<fieldset><legend>The check</legend>${CHECKS.map(([k, name, passes]) => `<label class="box"><input type="checkbox" name="check-${k}" value="yes" required> <b>${esc(name)}:</b> ${esc(passes)}</label>`).join("")}</fieldset>${byField(by)}<button>Approve</button></form>
<form method="post">${hidden("send_back", a.id)}<label>What to change, in one sentence<input name="reason" maxlength="240" required></label>${byField(by)}<button class="quiet">Send back</button></form></article>`
}

function oneAdvert(a: Advert, p: Panel | undefined, by: string) {
  const v = a.shown ?? a.draft
  const state = a.status === "hidden" ? `Hidden: ${esc(a.hiddenWhy ?? "")}` : a.status === "sent_back" || a.draftState === "sent_back" ? `${esc(SAY[a.status])}. Sent back: ${esc(a.sentBack ?? "")}` : esc(SAY[a.status]) + (a.draftState === "waiting" && a.shown ? ", with a change waiting for your check" : "")
  const runs = a.runsUntil !== a.endsOn ? ` Running on to ${day(a.runsUntil)} for the looks it was promised.` : ""
  const totals = `${a.total.looks.toLocaleString("en-US")} looks, ${a.total.peeks.toLocaleString("en-US")} peeks, ${a.total.visits.toLocaleString("en-US")} visits${a.own ? "" : ` of the ${(3000 * a.weeks).toLocaleString("en-US")} looks promised`}`
  return `<article><h3>${esc(v?.store ?? a.advertiser)} <small>${esc(a.advertiser)}</small></h3>
<p><b>${state}</b><br><small>${p ? `${esc(SIZES[p.size])}, ${esc(p.egg)}, ${esc(p.place)}` : esc(a.panel)}. ${day(a.startsOn)} to ${day(a.endsOn)}.${runs} ${a.own ? "Free, one of Faberland's own." : `Price agreed ${usd(a.price)}, not charged.`}${a.credit ? ` Credit owed: ${usd(a.credit)}.` : ""}${a.checkedBy ? ` Last checked by ${esc(a.checkedBy)}.` : ""}${a.reports ? ` ${a.reports} report${a.reports > 1 ? "s" : ""} from players.` : ""}</small></p>
<p>${totals}.</p>${a.days.length ? `<table><tr><th>Day</th><th>Looks</th><th>Peeks</th><th>Visits</th></tr>${a.days.map((d) => `<tr><td>${day(d.day)}</td><td>${d.looks}</td><td>${d.peeks}</td><td>${d.visits}</td></tr>`).join("")}</table>` : ""}
${a.status === "hidden" ? `<form method="post">${hidden("unhide", a.id)}${byField(by)}<button>Show it again</button></form>` : a.status !== "ended" ? `<form method="post">${hidden("hide", a.id)}<label>Why, in a few words<input name="reason" maxlength="240"></label>${byField(by)}<button class="quiet">Hide now</button></form>
<details><summary>Change the picture, store or product</summary><form method="post">${hidden("change", a.id)}${versionFields(v)}<button class="quiet">Send the change for a check</button></form></details>` : ""}</article>`
}

function versionFields(v?: Version | null) {
  return `<label>Picture or clip, https address<input name="picture" type="url" maxlength="500" required value="${esc(v?.picture ?? "")}"></label>
<label>Kind<select name="kind"><option value="picture"${v?.kind !== "clip" ? " selected" : ""}>Picture</option><option value="clip"${v?.kind === "clip" ? " selected" : ""}>Clip, 15 s at most, 30 pictures a second</option></select></label>
<label>Name on the plate<input name="store" maxlength="60" required value="${esc(v?.store ?? "")}"></label>
<label>Leads to: the store or product in Faberland<input name="destination" maxlength="200" required value="${esc(v?.destination ?? "")}"></label>
<label>Product, if it leads to one<input name="product" maxlength="120" value="${esc(v?.product ?? "")}"></label>
<label>Light colour, empty for the warm one<input name="light" maxlength="40" placeholder="1, 0.62, 0.22" value="${esc(v?.light?.join(", ") ?? "")}"></label>`
}

/** The page behind INBOX_PASSWORD at /adverts. `newId` makes a second press of "Send" add nothing. */
export function ownerPage(o: Overview, newId: string, note = "", by = "Owner") {
  const panel = (id: string) => o.panels.find((p) => p.id === id)
  const wait = o.adverts.filter((a) => a.draftState === "waiting" && a.status !== "hidden" && a.status !== "ended")
  const showing = (p: Panel) => o.adverts.filter((a) => a.panel === p.id && a.status === "live" && a.startsOn <= o.today && a.runsUntil >= o.today).sort((x, y) => Number(x.own) - Number(y.own))[0]
  const next = (p: Panel) => o.adverts.filter((a) => a.panel === p.id && a.status === "approved").sort((x, y) => x.startsOn.localeCompare(y.startsOn))[0]
  return `<h1>Adverts</h1>${note ? `<p role="alert" class="note">${esc(note)}</p>` : ""}
<p>Nothing shows on a panel until you approve it here. No payment is taken: prices are a record. Today is ${day(o.today)}, Toronto time.</p>
<h2>Waiting for your check (${wait.length})</h2>${wait.map((a) => waiting(a, panel(a.panel), by)).join("") || "<p>Nothing is waiting.</p>"}
<h2>The ten panels today</h2><table><tr><th>Panel</th><th>Shows</th><th>Next</th></tr>${o.panels.map((p) => { const s = showing(p), n = next(p); return `<tr><td>${esc(SIZES[p.size])}, ${esc(p.egg)}, ${esc(p.place)}${p.opening ? "<br><small>One of the first three</small>" : ""}</td><td>${s ? `${esc(s.shown?.store)}${s.own ? " <small>(ours)</small>" : ""}<br><small>until ${day(s.runsUntil)}</small>` : "<small>Empty: blue side, lights off</small>"}</td><td>${n ? `${esc(n.shown?.store)}<br><small>from ${day(n.startsOn)}</small>` : ""}</td></tr>` }).join("")}</table>
<h2>All adverts (${o.adverts.length})</h2>${o.adverts.map((a) => oneAdvert(a, panel(a.panel), by)).join("") || "<p>No adverts yet.</p>"}
<h2>Add an advert</h2><form method="post" class="in">${hidden("add", "1")}${hidden("id", newId)}
<label>Panel<select name="panel" required>${o.panels.map((p) => `<option value="${esc(p.id)}">${esc(SIZES[p.size])}, ${esc(p.egg)}, ${esc(p.place)}: ${usd(p.week)} a week</option>`).join("")}</select></label>
<label>Advertiser, a person or business<input name="advertiser" maxlength="120" required></label><label>Their contact<input name="contact" maxlength="200" required></label>
${versionFields()}
<label>First day<input name="starts" type="date" min="${esc(o.today)}" required></label>
<label>How long<select name="weeks"><option value="1">1 week</option><option value="4">4 weeks, 10% off</option><option value="13">13 weeks, 20% off</option></select></label>
<label class="box"><input type="checkbox" name="own" value="yes"> One of Faberland's own stores: free, and it gives way to any paid advert</label>
<button>Add it, to check next</button></form>
<h2>Prices for one week</h2><table><tr><th>Panel</th><th>In the Hub</th><th>In any other egg</th></tr>${(["walk", "drive", "fly"] as const).map((s) => { const w = (hub: boolean) => o.panels.find((p) => p.size === s && p.inHub === hub)?.week; const h = w(true), e = w(false); return `<tr><td>${SIZES[s]}</td><td>${h === undefined ? "" : usd(h)}</td><td>${e === undefined ? "" : usd(e)}</td></tr>` }).join("")}</table>
<p><small>4 weeks: 10% off. 13 weeks: 20% off. A paid week runs on until 3,000 looks are counted, for up to 4 weeks, unless the panel is sold for those days. Anything still short is written here as credit. Prices for panels outside the Hub that aren't placed yet follow the same table.</small></p>`
}

export const STYLE = `body{margin:0;background:#0a2233;color:#fff;font:16px/1.55 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:40px 20px 80px}h1{font-size:34px}h2{margin-top:48px}
article,form.in{background:#143349;border-radius:16px;padding:20px 24px;margin:14px 0}small{color:#a9c2d0}a{color:#ffc62e;overflow-wrap:anywhere}label{display:block;margin:10px 0}
input,select{font:inherit;padding:10px;border-radius:10px;border:0;width:100%;box-sizing:border-box;margin-top:4px}label.box{display:flex;gap:10px;align-items:flex-start}label.box input{width:auto;margin-top:6px}
fieldset{border:1px solid #ffffff33;border-radius:12px;margin:14px 0}button{font:inherit;padding:10px 18px;border-radius:99px;border:0;background:#ffc62e;cursor:pointer;margin:6px 0}button.quiet{background:#ffffff22;color:#fff}
table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:8px 6px;border-top:1px solid #ffffff22;vertical-align:top}.version{display:flex;gap:18px;flex-wrap:wrap}.version img{max-width:220px;max-height:260px;border-radius:10px;background:#0006}
dl{margin:0;flex:1;min-width:240px}dt{color:#a9c2d0;font-size:14px}dd{margin:0 0 8px}dd.new{color:#ffc62e}dd.new::after{content:"  new";font-size:12px}.note{background:#ffc62e22;padding:12px 16px;border-radius:12px}details{margin-top:10px}`
