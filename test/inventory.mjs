// npm run build, then node test/inventory.mjs. Accounts and inventory against a real Postgres made for the test, with made-up people.
// Needs redis-server and Postgres (initdb, pg_ctl, psql) on this computer. STAY=1 leaves the site up to look at.
import { files, settings, together } from "./together.mjs"
import { execFileSync, spawn } from "node:child_process"
import { randomUUID as uuid } from "node:crypto"
import { chmodSync, chownSync, existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const dir = mkdtempSync(join(tmpdir(), "fl-inv-")), state = join(dir, "state.json"), P = Number(process.env.PORT ?? 4330), R = P + 1000, G = P + 2000, base = `http://127.0.0.1:${P}`
const old = "/usr/lib/postgresql", bin = existsSync(old) ? join(old, readdirSync(old).sort((a, b) => b - a)[0], "bin") + "/" : "", root = process.getuid?.() === 0, data = join(dir, "pg")
// Postgres refuses to run as root, so there it runs as its own user.
chmodSync(dir, 0o755); if (root) chownSync(dir, Number(execFileSync("id", ["-u", "postgres"])), -1)
const pgRun = (cmd, args) => execFileSync(root ? "runuser" : bin + cmd, root ? ["-u", "postgres", "--", bin + cmd, ...args] : args, { stdio: "ignore", cwd: dir })
pgRun("initdb", ["-D", data, "-U", "postgres", "-A", "trust", "-E", "UTF8"]); pgRun("pg_ctl", ["-D", data, "-w", "-l", join(dir, "pg.log"), "-o", `-p ${G} -k ${dir} -h 127.0.0.1`, "start"])
const PG = `postgresql://postgres@127.0.0.1:${G}/postgres`, sql = (text) => execFileSync("psql", [PG, "-XqAt", "-v", "ON_ERROR_STOP=1"], { input: text, stdio: ["pipe", "pipe", "pipe"] }).toString().trim(), no = (text) => { try { sql(text); return "" } catch (e) { return String(e.stderr) } }
// What Supabase already has: its three roles, its users table, and open rights on new functions, which db/*.sql must close.
sql(`create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key); grant usage on schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`)
for (const f of ["001_accounts_inventory.sql", "002_website_routes.sql", "004_market.sql"]) sql(readFileSync(new URL("../db/" + f, import.meta.url), "utf8"))

const F = P + 3000, store = files(F)
const KEY = "game-server-key-for-tests-only-0123456789", env = { ...process.env, PORT: String(P), NODE_OPTIONS: `--import ${new URL("./fake.mjs", import.meta.url).pathname}`, FAKE_STATE: state, FAKE_PG: PG, REDIS_URL: `redis://127.0.0.1:${R}`, SUPABASE_URL: "https://supabase.test", SUPABASE_ANON_KEY: "anon", SUPABASE_SERVICE_KEY: "sb_secret_test", PASS_SECRET: "pass-secret-for-tests-only-0123456789", GAME_SERVER_API_KEY: KEY, GAME_REWARD_SKUS: "brass-blade, coin", ...settings(F) }
const kids = [], run = (cmd, args, e) => { const k = spawn(cmd, args, { env: e, stdio: ["ignore", "pipe", "pipe"] }); k.stderr.on("data", (d) => process.env.LOUD && process.stderr.write(d)); k.stdout.resume(); kids.push(k) }
const stop = () => { kids.forEach((k) => k.kill()); try { pgRun("pg_ctl", ["-D", data, "-m", "immediate", "stop"]) } catch {} }
process.on("uncaughtException", (e) => { console.error(e); stop(); process.exit(1) }); process.on("SIGTERM", () => { stop(); process.exit() })
const next = new URL("../node_modules/next/dist/bin/next", import.meta.url).pathname, wait = async (u) => { for (let i = 0; i < 150; i++) { try { return await fetch(u) } catch { await new Promise((r) => setTimeout(r, 100)) } } throw new Error("no answer: " + u) }
run("redis-server", ["--port", String(R), "--save", "", "--dir", dir], process.env); run(process.execPath, [next, "start", "-p", String(P)], env)
const bare = { ...env, PORT: String(P + 1) }; delete bare.PASS_SECRET; delete bare.LIVE_PUBLISH_KEY; run(process.execPath, [next, "start", "-p", String(P + 1)], bare)
await wait(base + "/"); await wait(`http://127.0.0.1:${P + 1}/`)

let bad = 0, count = 0; const ok = (name, pass, more = "") => { count++; if (!pass) bad++; console.log(pass ? "ok  " : "FAIL", name, pass ? "" : more) }
const S = () => JSON.parse(readFileSync(state, "utf8")), set = (o) => writeFileSync(state, JSON.stringify({ ...S(), ...o }))
let ip = 1
class Site {
  jar = {}; ip = `10.1.0.${ip++}`
  async go(method, path, body, headers = {}) {
    const r = await fetch(base + path, { method, redirect: "manual", headers: { cookie: Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; "), "x-forwarded-for": this.ip, ...(body ? { origin: base, "content-type": "application/json" } : {}), ...headers }, body: body && JSON.stringify(body) })
    for (const c of r.headers.getSetCookie()) { const [k, v] = c.split(";")[0].split("="); if (v) this.jar[k] = v; else delete this.jar[k] }
    const text = await r.text(); let data = null; try { data = JSON.parse(text) } catch {} return { status: r.status, data, text, headers: r.headers }
  }
  async login(email, name) { await this.go("POST", "/api/auth/start", { mode: "signup", email, name }); return this.go("POST", "/api/auth/verify", { code: "123456" }) }
}
class Game {
  ip = `10.2.0.${ip++}`; pass = ""
  async go(method, path, body, headers = {}) { const r = await fetch(base + path, { method, headers: { "content-type": "application/json", "x-forwarded-for": this.ip, ...(this.pass ? { authorization: `Bearer ${this.pass}` } : {}), ...headers }, body: body && JSON.stringify(body) }), text = await r.text(); let data = null; try { data = JSON.parse(text) } catch {} return { status: r.status, data, text } }
  async link(site) { const s = (await this.go("POST", "/api/link/start", {})).data; await site.go("POST", "/api/link/approve", { code: s.userCode }); const p = (await this.go("POST", "/api/link/poll", { deviceCode: s.deviceCode })).data; this.pass = p.pass; this.id = p.player.id; return p }
  own = async () => (await this.go("GET", "/api/inventory")).data
}
const host = new Game(), server = (method, path, body, key = KEY) => host.go(method, path, body, { "x-game-server-key": key })
const has = (o, sku) => o.items.find((i) => i.sku === sku)?.quantity ?? 0
const W = (n) => "0x" + String(n).repeat(40), give = (ref, sku, q, to, state = "{}") => sql(`set role service_role; select faberland_move('${ref}','${sku}',${q},null,'${to}','test','test',null,'${state}')`)
sql(`set role service_role; insert into faberland_items(sku,name,kind,is_unique,tradable) values ('cap','Test cap','wearable',false,true),('coin','Test coin','currency',false,true),('brass-blade','The Brass Blade','weapon',true,false),('car-m3','Test car','car',true,true),('badge','Founder badge','other',false,false)`)

// closed, and closed to others
ok("closed without its settings", (await fetch(`http://127.0.0.1:${P + 1}/api/inventory`)).status === 503 && (await (await fetch(`http://127.0.0.1:${P + 1}/api/link/start`, { method: "POST", body: "{}" })).json()).error === "closed")
for (const role of ["anon", "authenticated"]) ok(`${role} can run none of the functions`, sql(`select count(*) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and proname like 'faberland%' and has_function_privilege('${role}', p.oid, 'execute')`) === "0" && /permission denied/.test(no(`set role ${role}; select * from faberland_accounts`)))
ok("the server cannot skip the history", /permission denied/.test(no("set role service_role; update faberland_inventory set quantity = 9")) && /permission denied/.test(no("set role service_role; delete from faberland_history")))

// signing in and connecting a headset
const ann = new Site(), bob = new Site(), eve = new Site(), nobody = new Site()
ok("inventory needs a sign-in", (await nobody.go("GET", "/api/inventory")).status === 401)
await ann.login("ann@example.com", "Ann"); await bob.login("bob@example.com", "Bob"); await eve.login("eve@example.com", "Eve <b>"); await bob.go("GET", "/api/inventory")
const first = await ann.go("GET", "/api/inventory"); ok("first visit makes an empty account", first.status === 200 && first.data.player.name === "Ann" && first.data.canOwn === false && first.data.wallet === "" && !first.data.items.length, first.text); ok("no email or sign-in id shown", !/ann@|aaaa/.test(first.text), first.text)
await Promise.all([1, 2, 3, 4].map(() => eve.go("GET", "/api/inventory"))); ok("four first visits at once make one account", sql("select count(*) from faberland_accounts where email='eve@example.com'") === "1")
const quest = new Game(), start = (await quest.go("POST", "/api/link/start", {})).data; ok("headset gets a code", /^[A-Z2-9]{8}$/.test(start.userCode) && start.deviceCode.length === 32 && start.expiresIn === 600)
ok("waiting until it is typed", (await quest.go("POST", "/api/link/poll", { deviceCode: start.deviceCode })).data.status === "pending"); ok("typing it needs a sign-in", (await nobody.go("POST", "/api/link/approve", { code: start.userCode })).status === 401)
ok("another website cannot type it", (await ann.go("POST", "/api/link/approve", { code: start.userCode }, { origin: "https://evil.example" })).status === 400); ok("wrong code refused", (await ann.go("POST", "/api/link/approve", { code: "AAAAAAAA" })).data.error === "link")
ok("right code accepted, small letters and a space too", (await ann.go("POST", "/api/link/approve", { code: start.userCode.toLowerCase().replace(/^(.{4})/, "$1 ") })).data.ok)
const got = (await quest.go("POST", "/api/link/poll", { deviceCode: start.deviceCode })).data; ok("headset gets a pass", got.status === "ok" && got.pass && got.wallet === "" && got.canOwn === false); ok("the pass is given once", (await quest.go("POST", "/api/link/poll", { deviceCode: start.deviceCode })).status === 410)
quest.pass = got.pass; quest.id = got.player.id; ok("pass works", (await quest.own()).player.name === "Ann")
{ const g = new Game(), [k, b, m] = got.pass.split("."), body = JSON.parse(Buffer.from(b, "base64url")), tries = [`${k}.${Buffer.from(JSON.stringify({ ...body, exp: body.exp + 9e6 })).toString("base64url")}.${m}`, `${b}.${m}`, `${k}.${b}.`, "x", `${got.pass}.x`]; let all = true; for (const t of tries) { g.pass = t; all &&= (await g.go("GET", "/api/inventory")).status === 401 } ok("changed or made-up passes refused", all) }
{ const g = new Game(); let last; for (let i = 0; i < 12; i++) last = await eve.go("POST", "/api/link/approve", { code: "BBBBBBB" + "ABCDEFGHJKLM"[i] }); ok("guessing codes stops", last.status === 429); for (let i = 0; i < 21; i++) last = await g.go("POST", "/api/link/start", {}); ok("asking for codes without end stops", last.status === 429) }

// wallets
ok("a typed address is never proof", (await ann.go("POST", "/api/account/wallet", { wallet: W(1) })).data.error === "wallet")
const acc = (e) => sql(`select id from faberland_accounts where email='${e}'`), linkWallet = (e, w) => sql(`set role service_role; select faberland_link_wallet('${acc(e)}','${w}')`)
ok("no wallet, no things", (await server("POST", "/api/game/items", { id: "a1", player: quest.id, action: "grant", sku: "coin", reason: "test" })).data.error === "no-wallet")
linkWallet("ann@example.com", W(1).toUpperCase().replace("0X", "0x")); linkWallet("bob@example.com", W(2)); const rift = new Game(); const b2 = await rift.link(bob); ok("a linked wallet shows in both places", b2.wallet === W(2) && (await quest.own()).wallet === W(1) && (await ann.go("GET", "/api/inventory")).data.canOwn)
ok("one wallet per account", /already has a wallet/.test(no(`set role service_role; select faberland_link_wallet('${acc("bob@example.com")}','${W(3)}')`)))

// rewards
const reward = { id: "enigma-1", player: quest.id, action: "grant", sku: "brass-blade", reason: "Solved the first enigma" }
ok("rewards need the server's key", (await server("POST", "/api/game/items", reward, "wrong")).status === 403 && (await quest.go("POST", "/api/game/items", reward)).status === 403); ok("only listed rewards", (await server("POST", "/api/game/items", { ...reward, sku: "car-m3" })).data.error === "not-a-reward")
const many = await Promise.all([1, 2, 3, 4, 5].map(() => server("POST", "/api/game/items", reward))); ok("five of the same request give one", many.every((m) => m.data?.ok) && many.filter((m) => !m.data.repeated).length === 1 && (await quest.own()).uniqueItems.length === 1, JSON.stringify(many.map((m) => m.data)))
ok("same id for another thing refused", (await server("POST", "/api/game/items", { ...reward, sku: "coin" })).data.error === "id-used")
await server("POST", "/api/game/items", { id: "c1", player: quest.id, action: "grant", sku: "coin", quantity: 10, reason: "Race" }); await server("POST", "/api/game/items", { id: "c2", player: quest.id, action: "remove", sku: "coin", quantity: 4, reason: "Spent" }); ok("given and taken", has(await quest.own(), "coin") === 6)
ok("cannot take more than there is", (await server("POST", "/api/game/items", { id: "c3", player: quest.id, action: "remove", sku: "coin", quantity: 7, reason: "Spent" })).data.error === "not-owned"); ok("odd amounts refused", (await Promise.all([0, -1, 1.5, "2", 1e9].map((quantity, i) => server("POST", "/api/game/items", { id: "q" + i, player: quest.id, action: "grant", sku: "coin", quantity, reason: "x" })))).every((r) => r.status === 400))

// wearing and saving
give("t1", "cap", 2, W(1)); give("t2", "car-m3", 1, W(1), '{"paint":"red"}'); give("t3", "badge", 1, W(1)); give("t4", "cap", 1, W(2)); give("t5", "coin", 50, W(2))
let mine = await quest.own(); const car = mine.uniqueItems.find((u) => u.sku === "car-m3"), blade = mine.uniqueItems.find((u) => u.sku === "brass-blade")
ok("wear it in the game, see it on the site", (await quest.go("PUT", "/api/inventory/equipped", { sku: "cap", equipped: true })).status === 200 && (await ann.go("GET", "/api/inventory")).data.items.find((i) => i.sku === "cap").equipped); ok("wear a one-off thing", (await quest.go("PUT", "/api/inventory/equipped", { itemId: blade.itemId, equipped: true })).data.uniqueItems.find((u) => u.itemId === blade.itemId).equipped)
ok("cannot wear what you don't own", (await rift.go("PUT", "/api/inventory/equipped", { itemId: car.itemId, equipped: true })).data.error === "not-owned" && (await rift.go("PUT", "/api/inventory/equipped", { sku: "badge", equipped: true })).data.error === "not-owned")
ok("paint is saved", (await server("PUT", "/api/game/state", { player: quest.id, itemId: car.itemId, state: { paint: "gold", note: "it's \"new\"" } })).data?.ok && (await quest.own()).uniqueItems.find((u) => u.itemId === car.itemId).state.paint === "gold"); ok("a player cannot save it", (await quest.go("PUT", "/api/game/state", { player: quest.id, itemId: car.itemId, state: { ammo: 999 } })).status === 403); ok("not on someone else's thing", (await server("PUT", "/api/game/state", { player: rift.id, itemId: car.itemId, state: {} })).data.error === "not-owned")

// joining someone's world
const t = (await quest.go("POST", "/api/pass/ticket", {})).data, seen = await host.go("POST", "/api/pass/verify", { ticket: t.ticket }); ok("a host learns who joined and what they own", seen.data.wallet === W(1) && seen.data.player.id === quest.id && has(seen.data, "coin") === 6 && !/ann@/.test(seen.text)); ok("a ticket works once", (await host.go("POST", "/api/pass/verify", { ticket: t.ticket })).status === 410)
{ const g = new Game(); g.pass = (await quest.go("POST", "/api/pass/ticket", {})).data.ticket; ok("a ticket is not a pass, a pass is not a ticket", (await g.go("GET", "/api/inventory")).status === 401 && (await host.go("POST", "/api/pass/verify", { ticket: quest.pass })).status === 400) }

// exchanging
const offer = (who, to, g, w, id = uuid()) => who.go("POST", "/api/inventory/offers", { id, to: to.id, give: g, want: w }), end = (who, id, accept) => who.go("POST", `/api/inventory/offers/${id}`, { accept })
const deal = await offer(quest, rift, [{ sku: "car-m3", itemId: car.itemId }, { sku: "coin", quantity: 1 }], [{ sku: "coin", quantity: 40 }]); ok("offer made", deal.data.status === "open" && deal.data.mine, deal.text)
const see = (await rift.go("GET", `/api/inventory/offers/${deal.data.id}`)).data; ok("the other player sees both sides", !see.mine && see.from.name === "Ann" && see.give[0].name === "Test car" && see.give[0].state.paint === "gold" && see.want[0].quantity === 40); ok("nothing moved yet", has(await rift.own(), "coin") === 50)
const g3 = new Game(); g3.pass = ""; const third = new Site(); await third.login("cat@example.com", "Cat"); await g3.link(third); ok("a third player sees no offer", (await g3.go("GET", `/api/inventory/offers/${deal.data.id}`)).status === 404 && (await end(g3, deal.data.id, true)).status === 404); ok("you cannot accept your own offer", (await end(quest, deal.data.id, true)).status === 403)
const yes = await Promise.all([1, 2, 3].map(() => end(rift, deal.data.id, true))); mine = await quest.own(); let his = await rift.own(); ok("yes three times moves it once", yes.every((y) => y.status === 200) && has(mine, "coin") === 45 && has(his, "coin") === 11 && his.uniqueItems.length === 1 && !mine.uniqueItems.some((u) => u.sku === "car-m3"), JSON.stringify([yes.map((y) => y.data), mine.items, his.items])); ok("both see it is done", (await quest.go("GET", `/api/inventory/offers/${deal.data.id}`)).data.status === "done")
ok("no after done changes nothing", (await end(quest, deal.data.id, false)).data.status === "done"); ok("sending the offer again is the same offer", (await offer(quest, rift, [{ sku: "car-m3", itemId: car.itemId }, { sku: "coin", quantity: 1 }], [{ sku: "coin", quantity: 40 }], deal.data.id)).data.status === "done" && (await offer(quest, rift, [{ sku: "coin" }], [], deal.data.id)).data.error === "id-used")
const refuse = await offer(quest, rift, [{ sku: "coin", quantity: 5 }], []); ok("said no", (await end(rift, refuse.data.id, false)).data.status === "declined" && (await end(rift, refuse.data.id, true)).data.status === "declined" && has(await quest.own(), "coin") === 45); const back = await offer(quest, rift, [{ sku: "coin", quantity: 5 }], []); await end(quest, back.data.id, false); ok("taken back before the yes", (await end(rift, back.data.id, true)).data.status === "declined" && has(await rift.own(), "coin") === 11)
ok("cannot offer or ask for what isn't there", (await offer(quest, rift, [{ sku: "coin", quantity: 46 }], [])).data.error === "not-owned" && (await offer(quest, rift, [{ sku: "coin" }], [{ sku: "badge" }])).data.error === "not-owned" && (await offer(quest, rift, [{ sku: "car-m3", itemId: car.itemId }], [])).data.error === "not-owned"); ok("some things stay with you", (await offer(quest, rift, [{ sku: "badge" }], [])).data.error === "not-tradable")
ok("no wallet, no exchange", (await offer(quest, g3, [{ sku: "coin" }], [])).data.error === "other-no-wallet"); ok("strange offers refused", (await Promise.all([offer(quest, rift, [], [{ sku: "coin" }]), offer(quest, quest, [{ sku: "coin" }], []), offer(quest, rift, [{ sku: "coin", quantity: -5 }], []), offer(quest, rift, [{ sku: "coin" }, { sku: "coin" }], [])])).every((r) => r.status === 400))
const twice = [await offer(quest, rift, [{ sku: "coin", quantity: 45 }], []), await offer(quest, rift, [{ sku: "coin", quantity: 45 }], [])], res = await Promise.all(twice.map((o) => end(rift, o.data.id, true))); ok("the same coins promised twice go once", res.map((r) => r.status).sort().join() === "200,409" && has(await rift.own(), "coin") === 56 && has(await quest.own(), "coin") === 0, JSON.stringify(res.map((r) => r.data)))
const half = await offer(rift, quest, [{ sku: "coin", quantity: 10 }], [{ sku: "cap", quantity: 2 }]); await server("POST", "/api/game/items", { id: "x1", player: rift.id, action: "remove", sku: "coin", quantity: 50, reason: "Spent" }); ok("one side gone, nothing moves", (await end(quest, half.data.id, true)).status === 409 && has(await quest.own(), "cap") === 2 && has(await rift.own(), "coin") === 6 && (await rift.go("GET", `/api/inventory/offers/${half.data.id}`)).data.status === "failed")
{ const a = [], total = () => sql("select sum(quantity) from faberland_inventory where sku='coin'"); give("m1", "coin", 100, W(1)); give("m2", "coin", 100, W(2)); const before = total(); for (let i = 0; i < 8; i++) a.push(await (i % 2 ? offer(quest, rift, [{ sku: "coin", quantity: 3 }], [{ sku: "cap" }]) : offer(rift, quest, [{ sku: "coin", quantity: 2 }], [{ sku: "coin", quantity: 1 }]))); const r = await Promise.all(a.map((o, i) => end(i % 2 ? rift : quest, o.data.id, true))); ok("eight exchanges at once: nothing lost or doubled", r.every((x) => [200, 409].includes(x.status)) && total() === before && sql("select sum(quantity) from faberland_inventory where sku='cap'") === "3", JSON.stringify(r.map((x) => x.data))) }

// the database goes away in the middle
{ const o = await offer(rift, quest, [{ sku: "coin", quantity: 7 }], []), was = has(await quest.own(), "coin"); set({ dbDown: true }); const r1 = await end(quest, o.data.id, true), r2 = await quest.go("GET", "/api/inventory"); set({ dbDown: false }); ok("down says down", r1.status === 503 && r2.data.error === "down"); ok("the same yes works later", (await end(quest, o.data.id, true)).data.status === "done" && has(await quest.own(), "coin") === was + 7) }
{ const o = { id: "lost-1", player: quest.id, action: "grant", sku: "coin", quantity: 5, reason: "Race" }, was = has(await quest.own(), "coin"); set({ dbLose: true }); const r1 = await server("POST", "/api/game/items", o), r2 = await server("POST", "/api/game/items", o); ok("answer lost, asked again, given once", r1.status === 503 && r2.data.repeated === true && has(await quest.own(), "coin") === was + 5, JSON.stringify([r1.data, r2.data])) }

// history
const h = await quest.go("GET", "/api/inventory/history"); ok("history shows both ways, with a name and no wallet", h.data.history.some((x) => x.action === "exchange" && x.with === "Bob" && x.direction === "out") && h.data.history.some((x) => x.reason === "Solved the first enigma" && x.direction === "in") && !h.text.includes(W(2)) && !/@/.test(h.text), h.text.slice(0, 400)); for (let i = 0; i < 60; i++) if (i % 20 === 0) sql(`set role service_role; ${Array.from({ length: 20 }, (_, k) => `select faberland_move('h${i + k}','coin',1,null,'${W(1)}','test','test');`).join("")}`)
const p1 = (await quest.go("GET", "/api/inventory/history")).data, p2 = (await quest.go("GET", `/api/inventory/history?before=${p1.next}`)).data; ok("older history on the next page", p1.history.length === 50 && p2.history.length > 0 && p2.history[0].id < p1.next)

// a wallet that moves, an email that changes, an account on hold
const before = await quest.own(); linkWallet("eve@example.com", W(1)); const now = (await eve.go("GET", "/api/inventory")).data; ok("a wallet moves to another email with everything in it", now.wallet === W(1) && has(now, "coin") === has(before, "coin") && now.uniqueItems.length === before.uniqueItems.length); ok("the earlier email keeps an empty account", !(await ann.go("GET", "/api/inventory")).data.canOwn); ok("the earlier headset is out", (await quest.go("GET", "/api/inventory")).status === 401)
{ const s = S(), u = s.users["eve@example.com"]; delete s.users["eve@example.com"]; u.email = "eve.new@example.com"; s.users[u.email] = u; writeFileSync(state, JSON.stringify(s)); const again = new Site(); await again.login("eve.new@example.com"); const o = (await again.go("GET", "/api/inventory")).data; ok("a new email keeps the things", o.wallet === W(1) && sql(`select email from faberland_accounts where wallet='${W(1)}'`) === "eve.new@example.com") }
sql("update faberland_accounts set status='suspended' where email='bob@example.com'"); ok("an account on hold is out everywhere", (await rift.go("GET", "/api/inventory")).data.error === "suspended" && (await bob.go("GET", "/api/inventory")).status === 403)
ok("QR address opens the account page", await nobody.go("GET", "/link?code=ABCDEFGH").then((r) => r.status === 307 && r.headers.get("location") === "/account?code=ABCDEFGH")); ok("answers are never cached", /no-store/.test((await ann.go("GET", "/api/inventory")).headers.get("cache-control")))
for (const id of ["a", "b"]) execFileSync("redis-cli", ["-p", String(R), "sadd", "faberland:shop:shown", id.repeat(24)])
await together({ ok, site: eve, headset: await (async () => { const g = new Game(); await g.link(eve); return g })(), other: third, base, closed: `http://127.0.0.1:${P + 1}` })
let leaks = ""; try { leaks = readFileSync(state + ".leaks", "utf8") } catch {} ok("nothing left this computer", !leaks, leaks)
if (process.env.STAY) { console.log("up", base); await new Promise(() => {}) }
store.close(); stop(); console.log(bad ? `${bad} of ${count} failed` : `all ${count} passed`); process.exit(bad ? 1 : 0)
