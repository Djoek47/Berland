// node --experimental-transform-types --no-warnings test/adverts-routes.mjs. The advert routes themselves, run in Node without npm or a build:
// a real Postgres with db/*.sql, and test/fake.mjs in place of Supabase's network. Dates come from today, Toronto time.
import { execFileSync } from "node:child_process"
import { randomUUID as uuid } from "node:crypto"
import { chmodSync, chownSync, existsSync, mkdtempSync, readFileSync, readdirSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const dir = mkdtempSync(join(tmpdir(), "fl-adr-")), G = Number(process.env.PORT ?? 4350) + 2000
const old = "/usr/lib/postgresql", bin = existsSync(old) ? join(old, readdirSync(old).sort((a, b) => b - a)[0], "bin") + "/" : "", root = process.getuid?.() === 0, data = join(dir, "pg")
chmodSync(dir, 0o755); if (root) chownSync(dir, Number(execFileSync("id", ["-u", "postgres"])), -1)
const pgRun = (cmd, args) => execFileSync(root ? "runuser" : bin + cmd, root ? ["-u", "postgres", "--", bin + cmd, ...args] : args, { stdio: "ignore", cwd: dir })
pgRun("initdb", ["-D", data, "-U", "postgres", "-A", "trust", "-E", "UTF8"]); pgRun("pg_ctl", ["-D", data, "-w", "-l", join(dir, "pg.log"), "-o", `-p ${G} -k ${dir} -h 127.0.0.1`, "start"])
const stop = () => { try { pgRun("pg_ctl", ["-D", data, "-m", "immediate", "stop"]) } catch {} }
process.on("uncaughtException", (e) => { console.error(e); stop(); process.exit(1) })
const PG = `postgresql://postgres@127.0.0.1:${G}/postgres`, sql = (text) => execFileSync("psql", [PG, "-XqAt", "-v", "ON_ERROR_STOP=1"], { input: text, stdio: ["pipe", "pipe", "pipe"] }).toString().trim()
sql(`create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key); grant usage on schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`)
for (const f of ["001_accounts_inventory.sql", "002_website_routes.sql", "006_adverts.sql", "007_advert_target.sql"]) sql(readFileSync(new URL("../db/" + f, import.meta.url), "utf8"))

const KEY = "game-server-key-for-tests-only-0123456789"
Object.assign(process.env, { FAKE_STATE: join(dir, "state.json"), FAKE_PG: PG, SUPABASE_URL: "https://supabase.test", SUPABASE_ANON_KEY: "anon", SUPABASE_SERVICE_KEY: "sb_secret_test",
  INBOX_PASSWORD: "inbox-password-for-tests", GAME_SERVER_API_KEY: KEY, PASS_SECRET: "pass-secret-for-tests-only-0123456789", REDIS_URL: "redis://127.0.0.1:1" })
await import("./ts-paths.mjs"); await import("./fake.mjs")
const page = await import("../app/adverts/route.ts"), panels = await import("../app/api/ads/panels/route.ts"), counts = await import("../app/api/ads/counts/route.ts"), report = await import("../app/api/ads/report/route.ts")
const auth = { start: await import("../app/api/auth/start/route.ts"), verify: await import("../app/api/auth/verify/route.ts") }

let bad = 0, count = 0; const ok = (name, pass, more = "") => { count++; if (!pass) bad++; console.log(pass ? "ok  " : "FAIL", name, pass ? "" : more) }
const base = "https://faberland.test", same = { origin: base, host: "faberland.test" }
let jar = ""
const keep = (r) => { for (const c of r.headers.getSetCookie()) { const [kv] = c.split(";"); if (!kv.endsWith("=")) jar = [jar, kv].filter(Boolean).join("; ") } return r }
const get = async (path = "/adverts", cookie = jar) => keep(await page.GET(new Request(base + path, { headers: { cookie } })))
const post = async (fields, headers = same, cookie = jar) => keep(await page.POST(new Request(base + "/adverts", { method: "POST", headers: { ...headers, cookie }, body: new URLSearchParams(fields) })))
const today = sql("select (now() at time zone 'America/Toronto')::date"), plus = (n) => sql(`select ('${today}'::date + ${n})::text`)
const picture = { picture: "https://cdn.example.test/atelier.jpg", kind: "picture", store: "Atelier", destination: "hub/store/atelier", product: "", light: "" }
const ticks = Object.fromEntries(["who", "true", "leads", "looks", "children", "allowed", "calm", "readable", "quiet"].map((k) => [`check-${k}`, "yes"]))
const list = async () => (await (await panels.GET()).json()).panels

// the page is closed to others
ok("the page asks for the password", /Inbox password/.test(await (await get("/adverts", "")).text()))
ok("a wrong password is refused", (await post({ password: "nope" }, same, "")).status === 401)
ok("another website can't send the form", (await post({ password: process.env.INBOX_PASSWORD }, { origin: "https://evil.test", host: "faberland.test" }, "")).status === 403)
ok("the right password opens it for /adverts only", (await post({ password: process.env.INBOX_PASSWORD }, same, "")).status === 303 && /fl_ads=/.test(jar))
const first = await (await get()).text()
ok("the page opens with ten panels, all empty", first.includes("The ten panels today") && (first.match(/Empty: blue side, lights off/g) ?? []).length === 10)
ok("without the password, nothing can be changed", /Inbox password/.test(await (await post({ hide: uuid(), by: "Me" }, same, "")).text()))

// adding, checking, approving
const id = uuid(), add = { add: "1", id, panel: "hub-plaza-1", advertiser: "Atelier Ltd", contact: "ads@atelier.test", ...picture, starts: today, weeks: "1" }
ok("an advert is added and waits", (await post(add)).headers.get("location") === "/adverts?done=add" && (await (await get()).text()).includes("Waiting for your check (1)"))
ok("pressing Add twice adds it once", (await post(add)).status === 303 && sql("select count(*) from faberland_adverts") === "1")
ok("the price is set by the server, not the form", (await post({ ...add, id: uuid(), panel: "hub-plaza-2", price: "1" })).status === 303 && sql("select price_cents from faberland_adverts where panel_id = 'hub-plaza-2'") === "8000")
ok("the game sees nothing before approval", (await list()).every((p) => p.state === "empty" && p.advert === null))
ok("approving without every tick is refused", /Tick every box/.test(await (await post({ approve: id, by: "Owner", "check-who": "yes" })).text()))
ok("approving with the check", (await post({ approve: id, by: "Owner", ...ticks })).headers.get("location") === "/adverts?done=approve" && sql(`select status, checked_by from faberland_adverts where id = '${id}'`) === "live|Owner")
let shown = (await list()).find((p) => p.id === "hub-plaza-1")
ok("the game now sees the advert, its door and its numbers, without contact or price", shown.state === "approved" && shown.advert.id === id && shown.advert.store === "Atelier" && shown.at[0] === 36.07 && !/ads@atelier|8000|Atelier Ltd/.test(JSON.stringify(await list())))
ok("the panels list may be cached for 30 seconds by anyone", (await panels.GET()).headers.get("cache-control").includes("max-age=30"))

// a change, a send back, a hide
ok("a change waits, and the approved picture stays up", (await post({ change: id, ...picture, picture: "https://cdn.example.test/new.jpg" })).status === 303 && (await list()).find((p) => p.id === "hub-plaza-1").advert.picture.endsWith("/atelier.jpg"))
ok("sending the change back needs a sentence", /one sentence/.test(await (await post({ send_back: id, by: "Owner", reason: "" })).text()))
ok("the change is sent back and the advert stays up", (await post({ send_back: id, by: "Owner", reason: "It flashes." })).status === 303 && (await list()).find((p) => p.id === "hub-plaza-1").advert !== null)
ok("a second advert for the same days can't be approved", (await post({ ...add, id: uuid(), advertiser: "Rival" })).status === 400)
ok("hide at once", (await post({ hide: id, by: "Owner", reason: "Store closed." })).status === 303 && (await list()).find((p) => p.id === "hub-plaza-1").state === "empty")
ok("show again", (await post({ unhide: id, by: "Owner" })).status === 303 && (await list()).find((p) => p.id === "hub-plaza-1").state === "approved")
ok("bad text in a done note shows nothing", !(await (await get("/adverts?done=%3Cb%3Ehi")).text()).includes("<b>hi"))

// counts from the game server
const send = (body, key = KEY) => counts.POST(new Request(base + "/api/ads/counts", { method: "POST", headers: { "content-type": "application/json", "x-game-server-key": key }, body: JSON.stringify(body) }))
ok("only the game server may send counts", (await send({ batch: "b1", lines: [{ advert: id, looks: 1 }] }, "wrong")).status === 403)
const r1 = await (await send({ batch: "hub:1", lines: [{ advert: id, looks: 12, peeks: 3, visits: 1 }] })).json(), r2 = await (await send({ batch: "hub:1", lines: [{ advert: id, looks: 12, peeks: 3, visits: 1 }] })).json()
ok("a batch counts once", r1.ok && !r1.repeated && r2.repeated && sql(`select looks, peeks, visits from faberland_ad_daily where advert_id = '${id}'`) === "12|3|1")
ok("counts that say who looked are refused", (await send({ batch: "hub:2", lines: [{ advert: id, looks: 1, who: "player-1" }] })).status === 400)
ok("the owner sees today's totals", (await (await get()).text()).includes("12 looks, 3 peeks, 1 visits"))

// reports from players
const people = []
for (const email of ["a@test.test", "b@test.test", "c@test.test"]) {
  const s = await auth.start.POST(new Request(base + "/api/auth/start", { method: "POST", headers: { ...same, "content-type": "application/json", "x-forwarded-for": email }, body: JSON.stringify({ mode: "signup", email, name: email[0] }) }))
  const pending = s.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ")
  const v = await auth.verify.POST(new Request(base + "/api/auth/verify", { method: "POST", headers: { ...same, "content-type": "application/json", cookie: pending, "x-forwarded-for": email }, body: JSON.stringify({ code: "123456" }) }))
  people.push(v.headers.getSetCookie().map((c) => c.split(";")[0]).filter((c) => !c.endsWith("=")).join("; "))
}
const tell = (cookie, advert = id) => report.POST(new Request(base + "/api/ads/report", { method: "POST", headers: { ...same, "content-type": "application/json", cookie }, body: JSON.stringify({ advert }) }))
ok("reporting needs a sign-in", (await tell("")).status === 401)
const t1 = await (await tell(people[0])).json(), t1b = await (await tell(people[0])).json(), t2 = await (await tell(people[1])).json()
ok("two reports, one of them twice, leave it up", !t1.hidden && !t1b.hidden && !t2.hidden && sql(`select count(*) from faberland_ad_reports where advert_id = '${id}'`) === "2")
ok("the third player hides it", (await (await tell(people[2])).json()).hidden && (await list()).find((p) => p.id === "hub-plaza-1").state === "empty")
ok("reports keep a hash, never an account or email", sql("select bool_and(who ~ '^[0-9a-f]{32}$') and not exists (select 1 from faberland_ad_reports r join faberland_accounts a on r.who = a.id::text) from faberland_ad_reports") === "t")
ok("an unknown advert is named so", (await tell(people[0], uuid())).status === 404)
ok("the owner's page says why it's hidden", (await (await get()).text()).includes("Hidden: three players reported it"))

// closed without its settings
delete process.env.SUPABASE_SERVICE_KEY
ok("closed without the database", (await panels.GET()).status === 503 && (await send({ batch: "x", lines: [{ advert: id }] })).status === 503)

stop()
console.log(`\n${count - bad} of ${count} passed`)
process.exit(bad ? 1 : 0)
