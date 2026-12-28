// node --experimental-strip-types test/adverts-core.mjs. The advert rules and the owner's page, without a database or npm.
import { writeFileSync } from "node:fs"
import { CHECKS, STYLE, forGame, ownerPage, readCounts, readLight, readSend, readVersion, usd } from "../lib/ads-core.ts"

let bad = 0, count = 0; const ok = (name, pass, more = "") => { count++; if (!pass) bad++; console.log(pass ? "ok  " : "FAIL", name, pass ? "" : more) }
const from = (o) => (k) => o[k]
const good = { picture: "https://cdn.example.test/a.jpg", kind: "picture", store: "Atelier", destination: "hub/store/atelier", product: "", light: "" }
const id = "0b6d3c9e-8d3a-4f6e-9a0b-2b7e5c1d4f00"

ok("a good version", JSON.stringify(readVersion(from(good)).version) === JSON.stringify({ picture: good.picture, kind: "picture", store: "Atelier", destination: "hub/store/atelier", product: null, light: null }))
ok("http, spaces and quotes in the picture are refused", ["http://x.test/a.jpg", "https://x.test/a b.jpg", 'https://x.test/a".jpg', "javascript:alert(1)", ""].every((picture) => "error" in readVersion(from({ ...good, picture }))))
ok("a store name over 60 characters or none is refused", "error" in readVersion(from({ ...good, store: "x".repeat(61) })) && "error" in readVersion(from({ ...good, store: " " })))
ok("a clip is allowed, a gif is not", !("error" in readVersion(from({ ...good, kind: "clip" }))) && "error" in readVersion(from({ ...good, kind: "gif" })))
ok("light: empty, numbers or a colour", readLight("") === null && JSON.stringify(readLight("1, 0.62, 0.22")) === "[1,0.62,0.22]" && JSON.stringify(readLight("#ff9e38")) === "[1,0.62,0.22]" && readLight("2,0,0") === undefined && readLight("red") === undefined)
const send = { ...good, id, panel: "hub-plaza-1", advertiser: "Atelier Ltd", contact: "ads@atelier.test", starts: "2027-01-06", weeks: "4" }
ok("a new advert from the form", readSend(from(send), ["hub-plaza-1"]).weeks === 4 && readSend(from({ ...send, own: "yes" }), ["hub-plaza-1"]).own === true)
ok("only 1, 4 or 13 weeks, a real day and a known panel", "error" in readSend(from({ ...send, weeks: "2" }), ["hub-plaza-1"]) && "error" in readSend(from({ ...send, starts: "2027-02-30" }), ["hub-plaza-1"]) && "error" in readSend(from(send), ["hub-sky-1"]))
ok("the form can't set a price", !("price" in readSend(from({ ...send, price: "1" }), ["hub-plaza-1"])))

ok("counts: totals per advert", readCounts({ batch: "hub:1", lines: [{ advert: id.toUpperCase(), looks: 3, peeks: 1 }] })?.lines[0].advert === id && readCounts({ batch: "hub:1", lines: [{ advert: id, looks: 3 }] }).lines[0].visits === 0)
ok("counts that name a player are refused", readCounts({ batch: "b", lines: [{ advert: id, looks: 1, who: "x" }] }) === null && readCounts({ batch: "b", lines: [{ advert: id, looks: 1, players: ["a"] }] }) === null)
ok("bad counts are refused", [null, { batch: "b", lines: [] }, { batch: "b c", lines: [{ advert: id }] }, { batch: "b", lines: [{ advert: "x", looks: 1 }] }, { batch: "b", lines: [{ advert: id, looks: -1 }] }, { batch: "b", lines: [{ advert: id, looks: 1.5 }] }, { batch: "b", lines: Array(201).fill({ advert: id }) }].every((b) => readCounts(b) === null))

const shown = { picture: good.picture, kind: "picture", store: "Atelier", destination: "hub/store/atelier", product: null, light: null }
const g = forGame({ id: "hub-plaza-1", egg: "The Hub", place: "Plaza 1", size: "walk", at: ["36.07", "0.09", "-67.85"], turn: "-28.0", scale: "1.0", opening: true, advert: { ...shown, id, until: "2027-01-12", own: false, contact: "ads@x.test", price: 8000 } })
ok("the game gets numbers, the state and the advert, never the contact or price", g.state === "approved" && g.at[0] === 36.07 && g.turn === -28 && !("contact" in g.advert) && !("price" in g.advert))
ok("an empty panel says so", forGame({ id: "hub-sky-2", egg: "The Hub", place: "x", size: "fly", at: [0, 0, 0], turn: 0, scale: 1, opening: false, advert: null }).state === "empty")
ok("prices read as dollars", usd(8000) === "$80" && usd(114400) === "$1,144" && usd(6050) === "$60.50")

const panels = [["hub-plaza-1", "walk", true, 8000], ["hub-sky-1", "fly", true, 9000], ["hub-ring-road", "drive", true, 11000], ["desert-billboard-1", "drive", false, 7000]].map(([id, size, inHub, week], i) => ({ id, egg: inHub ? "The Hub" : "The Desert", place: `Place ${i + 1}`, size, inHub, opening: i < 3, week }))
const base = { panel: "hub-plaza-1", contact: "ads@atelier.test", own: false, startsOn: "2027-01-06", weeks: 1, endsOn: "2027-01-12", runsUntil: "2027-01-12", price: 8000, checkedBy: null, checkedAt: null, sentBack: null, hiddenWhy: null, credit: 0, sentAt: "2027-01-04T15:00:00Z", reports: 0, total: { looks: 0, peeks: 0, visits: 0 }, days: [] }
const adverts = [
  { ...base, id: "1".repeat(8) + "-0000-4000-8000-" + "0".repeat(12), advertiser: "<script>alert(1)</script>", status: "sent", draft: { ...shown, store: '"><img src=x onerror=alert(2)>' }, draftState: "waiting", shown: null },
  { ...base, id: "2".repeat(8) + "-0000-4000-8000-" + "0".repeat(12), panel: "hub-sky-1", advertiser: "Ever Mall", own: true, price: 0, status: "live", startsOn: "2027-01-04", draft: { ...shown, store: "Ever Mall", picture: "https://cdn.example.test/new.jpg" }, draftState: "waiting", shown: { ...shown, store: "Ever Mall" }, checkedBy: "Owner", total: { looks: 1200, peeks: 40, visits: 9 }, days: [{ day: "2027-01-05", looks: 700, peeks: 25, visits: 5 }, { day: "2027-01-04", looks: 500, peeks: 15, visits: 4 }] },
  { ...base, id: "3".repeat(8) + "-0000-4000-8000-" + "0".repeat(12), panel: "hub-ring-road", advertiser: "Garage Co", status: "hidden", hiddenWhy: "three players reported it", draft: null, draftState: null, shown: { ...shown, store: "Garage" }, reports: 3 },
]
const html = ownerPage({ today: "2027-01-05", panels, adverts }, id, "Approved.")
ok("nothing anyone typed reaches the page as HTML", !/<script>alert|<img src=x/.test(html) && html.includes("&#60;script&#62;"))
ok("approving needs every one of the nine checks ticked", (html.match(/name="check-[a-z]+" value="yes" required/g) ?? []).length === 2 * CHECKS.length && CHECKS.length === 9)
ok("a change to an advert that is up says the old one stays, and marks what's new", html.includes("The approved version stays up until you approve this one") && /<dd class="new"><a href="https:\/\/cdn.example.test\/new.jpg"/.test(html))
ok("the page shows daily totals and the looks promise", html.includes("1,200 looks, 40 peeks, 9 visits") && html.includes("of the 3,000 looks promised") === true)
ok("a hidden advert can be shown again", html.includes("Hidden: three players reported it") && html.includes('name="unhide"'))
ok("the form to add one carries a fresh id, and says no money is taken", html.includes(`name="id" value="${id}"`) && html.includes("No payment is taken"))
ok("the price table", html.includes("<td>Walk-in</td><td>$80</td>") && html.includes("<td>Drive-in</td><td>$110</td><td>$70</td>"))

if (process.env.PREVIEW) writeFileSync(process.env.PREVIEW, `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Faberland adverts (preview with made-up adverts)</title><style>${STYLE}</style><main>${html}</main>`)
console.log(`\n${count - bad} of ${count} passed`)
process.exit(bad ? 1 : 0)
