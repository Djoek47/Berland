// node test/adverts-db.mjs. The advert tables and functions (db/006_adverts.sql) on a real Postgres made for the test.
// Needs Postgres (initdb, pg_ctl, psql) on this computer, nothing from npm. Dates are passed in, so the test never depends on today.
import { execFileSync } from "node:child_process"
import { randomUUID as uuid } from "node:crypto"
import { chmodSync, chownSync, existsSync, mkdtempSync, readFileSync, readdirSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const dir = mkdtempSync(join(tmpdir(), "fl-ads-")), G = Number(process.env.PORT ?? 4340) + 2000
const old = "/usr/lib/postgresql", bin = existsSync(old) ? join(old, readdirSync(old).sort((a, b) => b - a)[0], "bin") + "/" : "", root = process.getuid?.() === 0, data = join(dir, "pg")
chmodSync(dir, 0o755); if (root) chownSync(dir, Number(execFileSync("id", ["-u", "postgres"])), -1)
const pgRun = (cmd, args) => execFileSync(root ? "runuser" : bin + cmd, root ? ["-u", "postgres", "--", bin + cmd, ...args] : args, { stdio: "ignore", cwd: dir })
pgRun("initdb", ["-D", data, "-U", "postgres", "-A", "trust", "-E", "UTF8"]); pgRun("pg_ctl", ["-D", data, "-w", "-l", join(dir, "pg.log"), "-o", `-p ${G} -k ${dir} -h 127.0.0.1`, "start"])
const stop = () => { try { pgRun("pg_ctl", ["-D", data, "-m", "immediate", "stop"]) } catch {} }
process.on("uncaughtException", (e) => { console.error(e); stop(); process.exit(1) })
const PG = `postgresql://postgres@127.0.0.1:${G}/postgres`, sql = (text) => execFileSync("psql", [PG, "-XqAt", "-v", "ON_ERROR_STOP=1"], { input: text, stdio: ["pipe", "pipe", "pipe"] }).toString().trim()
const no = (text) => { try { sql(text); return "" } catch (e) { return String(e.stderr) } }
sql(`create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key); grant usage on schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`)
for (const f of ["001_accounts_inventory.sql", "002_website_routes.sql", "006_adverts.sql"]) sql(readFileSync(new URL("../db/" + f, import.meta.url), "utf8"))

let bad = 0, count = 0; const ok = (name, pass, more = "") => { count++; if (!pass) bad++; console.log(pass ? "ok  " : "FAIL", name, pass ? "" : more) }
const lit = (v) => (v === null || v === undefined ? "null" : typeof v === "number" || typeof v === "boolean" ? String(v) : `'${(typeof v === "object" ? JSON.stringify(v) : v).replace(/'/g, "''")}'`)
/** Calls a function as the website's server does. */
const call = (fn, args) => { const out = sql(`set role service_role; select to_json(public.${fn}(${Object.entries(args).map(([k, v]) => `${k} => ${lit(v)}`).join(", ")}));`); return out ? JSON.parse(out) : null }
const refused = (fn, args) => { try { call(fn, args); return "" } catch (e) { return /ERROR:\s+(.*)/.exec(String(e.stderr))?.[1] ?? String(e.stderr) } }
const version = (store, more = {}) => ({ picture: `https://cdn.example.test/${store.toLowerCase()}.jpg`, kind: "picture", store, destination: `hub/store/${store.toLowerCase()}`, ...more })
const D = (n) => new Date(Date.UTC(2027, 0, 4 + n)).toISOString().slice(0, 10) // day 0 is Monday, January 4, 2027
const send = (panel, store, start, weeks, own = false, id = uuid()) => call("faberland_ad_send", { p_id: id, p_panel: panel, p_advertiser: `${store} Ltd`, p_contact: `ads@${store.toLowerCase()}.test`, p_version: version(store), p_starts: D(start), p_weeks: weeks, p_own: own, p_today: D(0) })
const decide = (id, action, day = 0, reason = null) => call("faberland_ad_decide", { p_id: id, p_action: action, p_by: "Owner", p_reason: reason, p_today: D(day) })
const now = (day) => Object.fromEntries(call("faberland_ad_now", { p_today: D(day) }).map((p) => [p.id, p.advert]))
const row = (id) => call("faberland_ad_overview", { p_today: D(0) }).adverts.find((a) => a.id === id)
const tidyOn = (day) => call("faberland_ad_now", { p_today: D(day) })

// closed to everyone but the server
for (const role of ["anon", "authenticated"]) ok(`${role} can run none of the advert functions and read no advert table`,
  sql(`select count(*) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and proname like 'faberland_ad%' and has_function_privilege('${role}', p.oid, 'execute')`) === "0" &&
  /permission denied/.test(no(`set role ${role}; select * from faberland_adverts`)) && /permission denied/.test(no(`set role ${role}; select * from faberland_ad_daily`)))
ok("the server can't write the tables by hand", /permission denied/.test(no("set role service_role; update faberland_adverts set status = 'live'")) &&
  /permission denied/.test(no("set role service_role; insert into faberland_ad_daily(advert_id, day) values (gen_random_uuid(), current_date)")) &&
  /permission denied/.test(no("set role service_role; update faberland_ad_prices set cents_a_week = 1")))
ok("the server can't run the inner steps", /permission denied/.test(no("set role service_role; select faberland_ad_tidy(current_date)")))

// prices, the same as PRICES_AND_CHECK.md
const price = (panel, weeks, own = false) => Number(sql(`select faberland_ad_price('${panel}', ${weeks}, ${own})`))
ok("one week: $80, $110 and $90 in the Hub, $70 for a drive-in elsewhere", price("hub-plaza-1", 1) === 8000 && price("hub-ring-road", 1) === 11000 && price("hub-sky-1", 1) === 9000 && price("desert-billboard-1", 1) === 7000)
ok("4 weeks 10% off, 13 weeks 20% off: $288, $1,144, $936, $252, $728", price("hub-plaza-1", 4) === 28800 && price("hub-ring-road", 13) === 114400 && price("hub-sky-1", 13) === 93600 && price("desert-billboard-2", 4) === 25200 && price("desert-billboard-3", 13) === 72800)
ok("Faberland's own adverts cost nothing", price("hub-plaza-1", 4, true) === 0)
ok("ten panels, three to start with", sql("select count(*), count(*) filter (where opening) from faberland_ad_panels") === "10|3")

// sending and checking
const a = send("hub-plaza-1", "Atelier", 2, 1)
ok("a sent advert waits, priced by the server", row(a).status === "sent" && row(a).draftState === "waiting" && row(a).price === 8000 && row(a).endsOn === D(8))
ok("sending the same advert again changes nothing", send("hub-plaza-1", "Atelier", 2, 1, false, a) === a && call("faberland_ad_overview", { p_today: D(0) }).adverts.length === 1)
ok("nothing shows before a person approves it", now(2)["hub-plaza-1"] === null)
ok("bad pictures, kinds, stores and lights are refused", /bad picture/.test(refused("faberland_ad_send", { p_id: uuid(), p_panel: "hub-plaza-2", p_advertiser: "X", p_contact: "x@x.test", p_version: version("X", { picture: "http://plain.test/a.jpg" }), p_starts: D(1), p_weeks: 1, p_today: D(0) })) &&
  /bad kind/.test(refused("faberland_ad_change", { p_id: a, p_version: version("Atelier", { kind: "gif" }) })) && /bad store/.test(refused("faberland_ad_change", { p_id: a, p_version: version("") })) &&
  /bad light/.test(refused("faberland_ad_change", { p_id: a, p_version: version("Atelier", { light: [1, 2, 0] }) })))
ok("a start in the past, 14 weeks or an unknown panel is refused", /bad start/.test(refused("faberland_ad_send", { p_id: uuid(), p_panel: "hub-plaza-2", p_advertiser: "X", p_contact: "x@x.test", p_version: version("X"), p_starts: D(-1), p_weeks: 1, p_today: D(0) })) &&
  /bad weeks/.test(refused("faberland_ad_send", { p_id: uuid(), p_panel: "hub-plaza-2", p_advertiser: "X", p_contact: "x@x.test", p_version: version("X"), p_starts: D(1), p_weeks: 14, p_today: D(0) })) &&
  /unknown panel/.test(refused("faberland_ad_send", { p_id: uuid(), p_panel: "nowhere", p_advertiser: "X", p_contact: "x@x.test", p_version: version("X"), p_starts: D(1), p_weeks: 1, p_today: D(0) })))
ok("sending back needs one sentence", /one sentence/.test(refused("faberland_ad_decide", { p_id: a, p_action: "send_back", p_by: "Owner", p_reason: " ", p_today: D(0) })))
ok("sending back", decide(a, "send_back", 0, "Move the words inside the gold line.") === "sent_back" && row(a).sentBack === "Move the words inside the gold line.")
ok("sent again for free, then approved before its first day", call("faberland_ad_change", { p_id: a, p_version: version("Atelier", { product: "Winter coat" }) }) === "sent" && decide(a, "approve") === "approved" && row(a).checkedBy === "Owner" && row(a).shown.product === "Winter coat")
ok("approving needs who checked it", /who checked/.test(refused("faberland_ad_decide", { p_id: a, p_action: "approve", p_by: "", p_today: D(0) })))
ok("it shows only inside its dates", now(1)["hub-plaza-1"] === null && now(2)["hub-plaza-1"]?.store === "Atelier" && now(8)["hub-plaza-1"]?.id === a)
ok("what the game reads holds no contact, price or advertiser", !/ads@|8000|Atelier Ltd/.test(JSON.stringify(now(3))) && now(3)["hub-plaza-1"].until === D(8))
ok("it goes live on its first day", (tidyOn(2), row(a).status === "live"))

// a change keeps the approved version up
ok("a new picture waits for a check, and the approved one stays up", call("faberland_ad_change", { p_id: a, p_version: version("Atelier", { picture: "https://cdn.example.test/new.jpg" }) }) === "live" &&
  now(3)["hub-plaza-1"].picture === "https://cdn.example.test/atelier.jpg" && row(a).draftState === "waiting")
ok("sending the change back leaves the advert live", decide(a, "send_back", 3, "The new picture flashes.") === "live" && now(3)["hub-plaza-1"].picture === "https://cdn.example.test/atelier.jpg")
ok("approving the change puts it up", call("faberland_ad_change", { p_id: a, p_version: version("Atelier", { picture: "https://cdn.example.test/calm.jpg" }) }) === "live" && decide(a, "approve", 3) === "live" && now(3)["hub-plaza-1"].picture === "https://cdn.example.test/calm.jpg")

// one advertiser per panel; our own adverts fill the gaps
ok("a panel can't be sold twice for the same days", /panel taken/.test(refused("faberland_ad_send", { p_id: uuid(), p_panel: "hub-plaza-1", p_advertiser: "B", p_contact: "b@b.test", p_version: version("B"), p_starts: D(5), p_weeks: 1, p_today: D(0) })))
const own = send("hub-plaza-1", "EverMall", 0, 13, true)
ok("one of our own fills it for free and gives way to the paid one", decide(own, "approve") === "live" && row(own).price === 0 && now(1)["hub-plaza-1"].store === "EverMall" && now(4)["hub-plaza-1"].store === "Atelier")

// counts: daily totals, never who
const c1 = call("faberland_ad_count", { p_batch: "hub-1:2027-01-07:1", p_lines: [{ advert: a, looks: 40, peeks: 6, visits: 2 }], p_today: D(3) })
const c2 = call("faberland_ad_count", { p_batch: "hub-1:2027-01-07:1", p_lines: [{ advert: a, looks: 40, peeks: 6, visits: 2 }], p_today: D(3) })
const c3 = call("faberland_ad_count", { p_batch: "hub-1:2027-01-07:2", p_lines: [{ advert: a, looks: 10, peeks: 1, visits: 0 }, { advert: uuid(), looks: 1, peeks: 0, visits: 0 }], p_today: D(3) })
ok("a batch counts once, and an unknown advert is named", !c1.repeated && c2.repeated && c3.unknown.length === 1 && sql(`select looks, peeks, visits from faberland_ad_daily where advert_id = '${a}' and day = '${D(3)}'`) === "50|7|2")
ok("the daily table has no column that could say who", sql("select string_agg(column_name, ',' order by column_name) from information_schema.columns where table_name = 'faberland_ad_daily'") === "advert_id,day,looks,peeks,visits")
ok("negative counts are refused", /violates check|out of range/.test(refused("faberland_ad_count", { p_batch: "neg", p_lines: [{ advert: a, looks: -5, peeks: 0, visits: 0 }], p_today: D(4) })))

// the looks promise: 3,000 a week, up to 4 weeks, then credit
const b = send("hub-sky-1", "Garage", 1, 1)
decide(b, "approve"); call("faberland_ad_count", { p_batch: "sky-1", p_lines: [{ advert: b, looks: 1200, peeks: 0, visits: 0 }], p_today: D(2) })
ok("a week that falls short of 3,000 looks keeps running", (tidyOn(8), row(b).status === "live" && row(b).runsUntil === D(8)) && (tidyOn(12), row(b).runsUntil === D(12)) && now(12)["hub-sky-1"]?.id === b)
call("faberland_ad_count", { p_batch: "sky-2", p_lines: [{ advert: b, looks: 1800, peeks: 0, visits: 0 }], p_today: D(12) })
ok("it ends once 3,000 are counted, with no credit", (tidyOn(13), row(b).status === "ended" && row(b).credit === 0) && now(13)["hub-sky-1"] === null)
const c = send("hub-plaza-2", "Quiet", 1, 1)
decide(c, "approve"); call("faberland_ad_count", { p_batch: "p2-1", p_lines: [{ advert: c, looks: 750, peeks: 0, visits: 0 }], p_today: D(3) })
ok("after 4 weeks short, the missing part is credit: 3/4 of $80 is $60", (tidyOn(29), row(c).status === "ended" && row(c).credit === 6000 && row(c).runsUntil <= D(28)))
const d1 = send("hub-plaza-3", "First", 1, 1), d2 = send("hub-plaza-3", "Next", 8, 1)
decide(d1, "approve"); decide(d2, "approve")
ok("the promise never runs into the next buyer's days", (tidyOn(8), row(d1).status === "ended" && row(d1).credit === 8000 && now(8)["hub-plaza-3"]?.id === d2))

// reports and hiding
const who = (n) => String(n).repeat(32).slice(0, 32)
ok("two reports leave it up, the same player twice counts once", !call("faberland_ad_report", { p_id: d2, p_who: who(1) }).hidden && !call("faberland_ad_report", { p_id: d2, p_who: who(1) }).hidden && !call("faberland_ad_report", { p_id: d2, p_who: who(2) }).hidden)
ok("the third player hides it until the owner looks", call("faberland_ad_report", { p_id: d2, p_who: who(3) }).hidden && row(d2).status === "hidden" && row(d2).hiddenWhy === "three players reported it" && now(9)["hub-plaza-3"] === null)
ok("a hidden advert can't be changed", /advert is hidden/.test(refused("faberland_ad_change", { p_id: d2, p_version: version("Next2") })))
ok("unhiding puts it back and clears the reports", decide(d2, "unhide", 9) === "live" && row(d2).reports === 0 && now(9)["hub-plaza-3"]?.id === d2)
ok("the owner can hide one at once", decide(d2, "hide", 9, "Store closed for good.") === "hidden" && row(d2).hiddenWhy === "Store closed for good." && now(10)["hub-plaza-3"] === null)
ok("a hidden one still holds its days, so it can come back", /panel taken/.test(refused("faberland_ad_send", { p_id: uuid(), p_panel: "hub-plaza-3", p_advertiser: "Z", p_contact: "z@z.test", p_version: version("Z"), p_starts: D(10), p_weeks: 1, p_today: D(0) })))

// the overview
const ov = call("faberland_ad_overview", { p_today: D(3) }), oa = ov.adverts.find((x) => x.id === a)
ok("the owner's overview has the panels with their prices and each advert's totals", ov.panels.length === 10 && ov.panels.find((p) => p.id === "hub-ring-road").week === 11000 && oa.total.looks === 50 && oa.days[0].day === D(3))

stop()
console.log(`\n${count - bad} of ${count} passed`)
process.exit(bad ? 1 : 0)
