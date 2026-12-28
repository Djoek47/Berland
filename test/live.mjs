// npm run build, then npm test. Needs redis-server on this computer. Uses stand-ins for Supabase, Stripe and Printify. SHOP=live npm test runs the shop with a live-looking Stripe key.
import { spawn } from "node:child_process"
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import Stripe from "stripe"

const dir = mkdtempSync(join(tmpdir(), "fl-")), state = join(dir, "state.json"), P = Number(process.env.PORT ?? 4310), R = P + 1000, base = `http://127.0.0.1:${P}`
const SECRET = "whsec_test", env = { ...process.env, PORT: String(P), NODE_OPTIONS: `--import ${new URL("./fake.mjs", import.meta.url).pathname}`, FAKE_STATE: state, REDIS_URL: `redis://127.0.0.1:${R}`, SUPABASE_URL: "https://supabase.test", SUPABASE_ANON_KEY: "anon", STRIPE_SECRET_KEY: "sk_test_fake", STRIPE_WEBHOOK_SECRET: SECRET, TESTER_PASSWORD: "tester-password", TESTER_BUILD_URL: "https://files.example.com/build.zip", INBOX_PASSWORD: "inbox-password-1", PRINTIFY_API_TOKEN: "pfy-token", PRINTIFY_SHOP_ID: "77", PRINTIFY_WEBHOOK_SECRET: "printify-secret-123", ...(process.env.SHOP === "live" ? { STRIPE_SECRET_KEY: "sk_live_fake", SHOP_LIVE: "yes", SHOP_COUNTRIES: "us, CA, fr, zz" } : {}) }
const kids = [], run = (cmd, args, e) => { const k = spawn(cmd, args, { env: e, stdio: ["ignore", "pipe", "pipe"] }); k.stderr.on("data", (d) => process.env.LOUD && process.stderr.write(d)); kids.push(k); return k }
const next = new URL("../node_modules/next/dist/bin/next", import.meta.url).pathname, wait = async (u) => { for (let i = 0; i < 100; i++) { try { return await fetch(u) } catch { await new Promise((r) => setTimeout(r, 100)) } } throw new Error("no answer: " + u) }
run("redis-server", ["--port", String(R), "--save", "", "--dir", dir], process.env); run(process.execPath, [next, "start", "-p", String(P)], env)
await wait(base + "/")
if (process.env.STAY) { console.log("up", base, state); process.on("SIGTERM", () => { kids.forEach((k) => k.kill()); process.exit() }); await new Promise(() => {}) }

let bad = 0; const ok = (name, pass, more = "") => { if (!pass) bad++; console.log(pass ? "ok  " : "FAIL", name, pass ? "" : more) }
const S = () => JSON.parse(readFileSync(state, "utf8")), pay = (id) => { const s = S(); s.sessions[id].payment_status = "paid"; writeFileSync(state, JSON.stringify(s)) }
let ip = 1
class Person {
  jar = {}; ip = `10.0.0.${ip++}`
  async go(path, body, headers = {}) {
    const r = await fetch(base + path, { redirect: "manual", method: body === undefined ? "GET" : "POST", headers: { cookie: Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; "), "x-forwarded-for": this.ip, ...(body === undefined ? {} : { origin: base, "content-type": "application/json" }), ...headers }, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) })
    for (const c of r.headers.getSetCookie()) { const [k, v] = c.split(";")[0].split("="); if (!v) delete this.jar[k]; else this.jar[k] = v; if (!/HttpOnly/.test(c) || !/Secure/.test(c) || !/SameSite=Lax/.test(c)) ok("cookie flags " + k, false, c) }
    const text = await r.text(); let data = null; try { data = JSON.parse(text) } catch {} return { status: r.status, data, text, to: r.headers.get("location"), headers: r.headers }
  }
  async login(email, name) { await this.go("/api/auth/start", { mode: name ? "signup" : "login", email, name }); return this.go("/api/auth/verify", { code: "123 456" }) }
}
const hook = async (type, object, secret = SECRET) => { const payload = JSON.stringify({ id: "evt_1", object: "event", type, data: { object } }); return fetch(base + "/api/webhooks/stripe", { method: "POST", body: payload, headers: { "stripe-signature": await Stripe.webhooks.generateTestHeaderStringAsync({ payload, secret }) } }).then((r) => r.status) }

const back = (session, type = "charge.refunded", refunded = true) => hook(type, { id: "ch_1", object: "charge", refunded, payment_intent: S().sessions[session].payment_intent })
const { createClient } = await import("redis"), store = createClient({ url: `redis://127.0.0.1:${R}` }); await store.connect()
const any = new Person(), ann = new Person(), bob = new Person()
const shop = (live) => import("./shop.mjs").then((m) => m.shop({ ok, S, state, pay, Person, hook, base, live, back, store }))
if (process.env.SHOP === "live") { await shop(true); store.destroy(); let leaks = ""; try { leaks = readFileSync(state + ".leaks", "utf8") } catch {} ok("nothing left this computer", !leaks, leaks); kids.forEach((k) => k.kill()); console.log(bad ? `${bad} failed` : "all passed"); process.exit(bad ? 1 : 0) }
// pages
const map = (await any.go("/sitemap.xml")).text.match(/<loc>[^<]+/g).map((l) => new URL(l.slice(5)).pathname)
const pages = await Promise.all([...map, "/account", "/testers"].map((p) => any.go(p).then((r) => [p, r.status, (r.text.match(/<h1/g) ?? []).length, /href="#(?!content)/.test(r.text), r.text.match(/<title>(.*?)</)?.[1]])))
ok(`${pages.length} pages answer`, pages.length > 35 && pages.every((p) => p[1] === 200 && p[2] === 1 && !p[3]), JSON.stringify(pages.filter((p) => p[1] !== 200 || p[2] !== 1 || p[3]))); ok("titles differ", new Set(pages.map((p) => p[4])).size === pages.length)
const heads = await Promise.all(map.map((p) => any.go(p).then((r) => [p, r.text.match(/name="description" content="(.*?)"/)?.[1], r.text.match(/canonical" href="https:\/\/faberland\.online(.*?)"/)?.[1], r.text.match(/og:image" content="https:\/\/faberland\.online(.*?)"/)?.[1]])))
ok("search texts differ and shared pictures exist", new Set(heads.map((h) => h[1])).size === map.length && heads.every((h) => h[2] === h[0]) && (await Promise.all([...new Set(heads.map((h) => h[3]))].map((p) => any.go(p)))).every((r) => r.status === 200))
ok("private pages stay out of search", (await Promise.all(["/account", "/testers", "/cart", "/order", "/login", "/signup"].map((p) => any.go(p)))).every((r) => /content="noindex"/.test(r.text)))
const pace = await any.go("/pace.js"); ok("every page is measured", pace.status === 200 && /injectSpeedInsights\(\{ beforeSend/.test(pace.text) && !/^export/m.test(pace.text) && (await Promise.all(map.map((p) => any.go(p)))).every((r) => r.text.includes('src="/pace.js"')))
ok("unknown page is 404", (await any.go("/nothing-here")).status === 404); ok("old addresses move", (await any.go("/marketplace")).to === "/spaces" && (await any.go("/faberplot/12")).to === "/map")
const oldRoutes = ["reset", "debug", "database-status", "process-rental", "create-checkout-session", "user-plots", "opensea", "test-expiring"]; ok("old open routes are gone", (await Promise.all(oldRoutes.map((r) => any.go("/api/" + r)))).every((r) => r.status === 404))
const h = (await any.go("/")).headers; ok("security headers", h.get("x-frame-options") === "DENY" && /default-src 'self'/.test(h.get("content-security-policy")))
// messages
const msg = { topic: "seller", name: "Ann <b>", email: "ann@example.com", message: "Hello <script>alert(1)</script>" }
ok("message kept", (await any.go("/api/requests", msg)).data?.ok); ok("empty message refused", (await any.go("/api/requests", { ...msg, message: "" })).data.error === "missing"); ok("bad email refused", (await any.go("/api/requests", { ...msg, email: "x" })).status === 400)
ok("other website refused", (await any.go("/api/requests", msg, { origin: "https://evil.example" })).status === 400); ok("trap field keeps nothing", (await any.go("/api/requests", { ...msg, website: "x", name: "ROBOT" })).data.ok)
const flood = new Person(); let last; for (let i = 0; i < 9; i++) last = await flood.go("/api/requests", { ...msg, message: "flood" }); ok("ninth message waits", last.status === 429)
// sign-in
ok("nobody signed in", (await ann.go("/api/auth/me")).data.user === null); ok("code before email refused", (await ann.go("/api/auth/verify", { code: "123456" })).status === 410)
const unknown = await any.go("/api/auth/start", { mode: "login", email: "nobody@example.com" }); ok("unknown address looks the same", unknown.status === 200 && unknown.data.ok)
await ann.go("/api/auth/start", { mode: "signup", email: "ANN@example.com", name: "Ann" }); ok("wrong code refused", (await ann.go("/api/auth/verify", { code: "999999" })).data.error === "code"); ok("right code signs in", (await ann.go("/api/auth/verify", { code: "123456" })).data.ok)
const me = await ann.go("/api/auth/me"); ok("account shows name and email", me.data.user?.name === "Ann" && me.data.user.email === "ann@example.com" && !me.data.user.id, me.text)
{ const s = S(); s.old = [ann.jar.fl_access]; writeFileSync(state, JSON.stringify(s)); const before = ann.jar.fl_access, r = await ann.go("/api/auth/me"); ok("old sign-in renews itself", r.data.user?.name === "Ann" && ann.jar.fl_access !== before) }
{ const s = S(); s.users["typed@example.com"] = { id: "u99", email: "typed@example.com", user_metadata: {} }; writeFileSync(state, JSON.stringify(s)); const typed = new Person(); typed.jar.fl_access = "access-u99-1"; ok("an address nobody proved is not signed in", (await typed.go("/api/auth/me")).data.user === null) }
const guess = new Person(); await guess.go("/api/auth/start", { mode: "login", email: "ann@example.com" }); for (let i = 0; i < 9; i++) last = await guess.go("/api/auth/verify", { code: "000000" }); ok("guessing codes stops", last.status === 429)
// rentals
await bob.login("bob@example.com", "Bob"); const rent = (who, space, term = "month", x = {}) => who.go("/api/rentals/checkout", { space, term, ...x })
ok("must sign in to rent", (await rent(any, 12)).data.error === "login"); ok("unlisted space refused", (await rent(ann, 4)).data.error === "taken"); ok("unknown space or term refused", (await rent(ann, 99)).status === 400 && (await rent(ann, 12, "toString")).status === 400)
const one = await rent(ann, 12, "quarter", { price: 1, amount: 1 }), c1 = S().sessions.cs_test_1; const { PLOTS } = await import("../public/js/content.js")
ok("price is the server's", one.data.url && c1.amount_total === PLOTS[12][0] * 3 * 90, String(c1?.amount_total)); ok("goes to Stripe, comes back here", c1.sent.success_url === `${base}/account?paid={CHECKOUT_SESSION_ID}` && c1.customer_email === "ann@example.com", c1.sent.success_url)
ok("space held while paying", (await rent(bob, 12)).data.error === "held"); ok("not rented before paying", (await ann.go("/api/rentals/confirm", { session: "cs_test_1" })).data.result === "unpaid" && !(await any.go("/api/spaces")).data.taken.includes(12))
pay("cs_test_1"); ok("someone else cannot confirm it", (await bob.go("/api/rentals/confirm", { session: "cs_test_1" })).status === 403)
ok("false Stripe message refused", (await hook("checkout.session.completed", S().sessions.cs_test_1, "whsec_wrong")) === 400)
const both = await Promise.all([hook("checkout.session.completed", S().sessions.cs_test_1), ann.go("/api/rentals/confirm", { session: "cs_test_1" }), hook("checkout.session.completed", S().sessions.cs_test_1)]); ok("Stripe messages accepted", both[0] === 200 && both[2] === 200)
const days = async (who, space) => Math.round(((await who.go("/api/auth/me")).data.rentals.find((r) => r.space === space)?.until - Date.now() / 1000) / 86400)
ok("counted once: 90 days", (await days(ann, 12)) === 90, String(await days(ann, 12))); const pub = await any.go("/api/spaces"); ok("map says taken, not by whom", pub.data.taken.includes(12) && !/ann|email|u1/.test(pub.text)); ok("taken space refused", (await rent(bob, 12)).data.error === "taken")
await rent(ann, 12, "month"); pay("cs_test_2"); await ann.go("/api/rentals/confirm", { session: "cs_test_2" }); ok("adding time: 120 days", (await days(ann, 12)) === 120, String(await days(ann, 12)))
await rent(bob, 13); await hook("checkout.session.expired", S().sessions.cs_test_3); ok("abandoned payment frees the space", (await rent(ann, 13)).data.url); pay("cs_test_3"); pay("cs_test_4"); await hook("checkout.session.completed", S().sessions.cs_test_4); const late = await bob.go("/api/rentals/confirm", { session: "cs_test_3" }); ok("late second payment is flagged", late.data.result === "taken", late.text)
// money that goes back
{ const until = async (who, n) => (await who.go("/api/auth/me")).data.rentals.find((r) => r.space === n)?.until ?? 0, before = await until(ann, 12)
  await back("cs_test_4", "charge.refunded", false); ok("part of the money back changes nothing", (await until(ann, 13)) > 0)
  await back("cs_test_4"); await back("cs_test_4"); ok("full refund ends the rental", (await until(ann, 13)) === 0 && !(await any.go("/api/spaces")).data.taken.includes(13)); await ann.go("/api/rentals/confirm", { session: "cs_test_4" }); ok("and coming back to the page does not bring it back", (await until(ann, 13)) === 0)
  await back("cs_test_1", "charge.dispute.created"); ok("a disputed payment loses only its own days", before - (await until(ann, 12)) === 90 * 86400, String(before - (await until(ann, 12)))) }
// keeping spaces without paying
{ const eve = new Person(); await eve.login("eve@example.com", "Eve"); const free = Object.entries(PLOTS).filter(([n, p]) => p[3] === 1 && ![12, 13].includes(+n)).map(([n]) => +n), got = []; for (const n of free.slice(0, 5)) got.push((await rent(eve, n)).data); ok("three unpaid spaces at most", got.slice(0, 3).every((d) => d.url) && got[3].error === "many" && got[4].error === "many", JSON.stringify(got)); ok("the same space again is fine", (await rent(eve, free[0])).data.url)
  const c = Object.values(S().sessions).find((x) => x.metadata.space === String(free[1])); await hook("checkout.session.expired", c); ok("giving one up makes room", (await rent(eve, free[3])).data.url)
  await store.set("faberland_plots", JSON.stringify([{ id: free[6], isSold: true, userEmail: "old@example.com", rentalEndDate: "2099-01-01T00:00:00Z" }])); ok("a space from the earlier site counts as taken", (await any.go("/api/spaces")).data.taken.includes(free[6]))
  const boss = new Person(), form = (b) => boss.go("/inbox", new URLSearchParams(b).toString(), { "content-type": "application/x-www-form-urlencoded" }); await any.go("/inbox", `free=${free[6]}`, { "content-type": "application/x-www-form-urlencoded" }); ok("a visitor cannot free it", (await any.go("/api/spaces")).data.taken.includes(free[6])); await form({ password: "inbox-password-1" }); ok("the team sees where it came from", /From the earlier site/.test((await boss.go("/inbox")).text)); await form({ free: String(free[6]) }); ok("the team can free it", !(await any.go("/api/spaces")).data.taken.includes(free[6])) }
{ let stuck = ""; for await (const keys of store.scanIterator({ MATCH: "tries:*" })) for (const k of [keys].flat()) if ((await store.ttl(k)) < 0) stuck = k; ok("every try counter ends by itself", !stuck, stuck) }
await ann.go("/api/auth/logout", {}); ok("log out", (await ann.go("/api/auth/me")).data.user === null)
// testers
ok("download needs the password", (await any.go("/testers/download")).to === "/testers"); ok("wrong password", (await any.go("/api/testers", { password: "nope" })).data.error === "wrong"); ok("right password", (await any.go("/api/testers", { password: "tester-password" })).data.ready); ok("download opens", (await any.go("/testers/download")).to === "https://files.example.com/build.zip")
{ const f = new Person(); f.jar.fl_tester = `${Math.floor(Date.now() / 1000) + 9999}.forged`; ok("made-up pass refused", (await f.go("/testers/download")).to === "/testers") }
// inbox
const form = (who, o) => who.go("/inbox", new URLSearchParams(o).toString(), { "content-type": "application/x-www-form-urlencoded" }), team = new Person()
ok("inbox closed to others", !/ann@example/.test((await team.go("/inbox")).text)); ok("inbox wrong password", (await form(team, { password: "tester-password" })).status === 401); await form(team, { password: "inbox-password-1" })
let box = (await team.go("/inbox")).text; ok("inbox shows message, rental, refund", /ann@example\.com/.test(box) && /Refund these/.test(box) && /cs_test_3/.test(box)); ok("message text is safe", !/<script>alert/.test(box) && !/ROBOT/.test(box))
await back("cs_test_3"); ok("refunding the late payment takes it off the list", !/cs_test_3/.test((await team.go("/inbox")).text))
const idOf = box.match(/name="delete" value="([^"]+)"/)[1], n = +box.match(/Messages \((\d+)\)/)[1]; await form(any, { delete: idOf }); await form(team, { delete: idOf }); box = (await team.go("/inbox")).text; ok("team deletes one", +box.match(/Messages \((\d+)\)/)[1] === n - 1)
await shop(false)
// AI connection
const rpc = (method, params, headers) => any.go("/api/mcp", { jsonrpc: "2.0", id: 1, method, params }, headers).then((r) => r.data), NEW = "2026-07-28", cur = (method, params = {}, name) => rpc(method, { ...params, _meta: { "io.modelcontextprotocol/protocolVersion": NEW } }, { "mcp-protocol-version": NEW, "mcp-method": method, ...(name ? { "mcp-name": name } : {}) })
ok("AI: earlier clients", (await rpc("initialize", { protocolVersion: "2025-06-18" })).result.protocolVersion === "2025-06-18" && (await rpc("tools/list")).result.tools.length === 5); ok("AI: current clients", (await cur("server/discover")).result.supportedVersions[0] === NEW)
const tool = async (name, args = {}) => (await cur("tools/call", { name, arguments: args }, name)).result, spaces = await tool("list_spaces", { district: "Arts", max_price: 75 })
ok("AI: worlds", /desert: The Desert/.test((await tool("list_worlds")).content[0].text) && /Being built/.test((await tool("get_world", { world: "desert" })).content[0].text)); ok("AI: spaces", /Arts District/.test(spaces.content[0].text) && !/Market District/.test(spaces.content[0].text)); ok("AI: taken space left out", !/Space 12,/.test((await tool("list_spaces")).content[0].text))
ok("AI: selling guide", /Hoodie/.test((await tool("get_selling_guide")).content[0].text)); ok("AI: message", !(await tool("send_request", { ...msg, message: "from ai" })).isError && (await tool("send_request", { topic: "x" })).isError); ok("AI: odd world name", (await tool("get_world", { world: "__proto__" })).isError)
let leaks = ""; try { leaks = readFileSync(state + ".leaks", "utf8") } catch {} ok("nothing left this computer", !leaks, leaks)
kids.forEach((k) => k.kill()); console.log(bad ? `${bad} failed` : "all passed"); process.exit(bad ? 1 : 0)
