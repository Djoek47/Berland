// Run by test/inventory.mjs. The cart shared by the game and the website, and live store content, on the real server with stand-in hosts.
import { createServer } from "node:http"
import { makeKey, open, pluginOf, seal, sha256 } from "../lib/live/format.mjs"

const head = makeKey(), approval = makeKey(), TEAM = "team-key-for-tests-only-0123456789abcd", CLOCK = "clock-key-for-tests-only-0123456789abc"
const kept = new Map()
/** One small server that keeps files the way an IPFS node does: add gives a name back, /f/<sha256> sends the file. */
export const files = (port) => createServer((q, s) => {
  if (q.url.startsWith("/f/")) { const b = kept.get(q.url.slice(3)); s.writeHead(b ? 200 : 404); return s.end(b) }
  const parts = []; q.on("data", (d) => parts.push(d)); q.on("end", () => { const all = Buffer.concat(parts), from = all.indexOf("\r\n\r\n") + 4, body = all.subarray(from, all.lastIndexOf("\r\n--")); kept.set(sha256(body), body); s.end(JSON.stringify({ Hash: "bafk" + sha256(body) })) })
}).listen(port, "127.0.0.1")
export const settings = (port) => ({
  PRINTIFY_API_TOKEN: "pfy-token", PRINTIFY_SHOP_ID: "77", LIVE_CHANNEL: "test", LIVE_PUBLISH_KEY: head.secret.replaceAll("\n", "\\n"), LIVE_APPROVAL_KEYS: approval.public, LIVE_TEAM_KEY: TEAM, CRON_SECRET: CLOCK,
  LIVE_HOSTS: JSON.stringify([{ type: "kubo", name: "one", api: `http://127.0.0.1:${port}`, source: `http://127.0.0.1:${port}/f/{sha256}` }, { name: "two", source: `http://127.0.0.1:${port}/f/{sha256}` }]),
})

export async function together({ ok, site, headset, other, base, closed }) {
  // ---------- the cart
  const tee = "a".repeat(24), hood = "b".repeat(24), add = (who, body, how = "POST") => who.go(how, "/api/cart/items", body), cart = async (who) => (await who.go("GET", "/api/cart")).data
  ok("a cart needs a sign-in", (await fetch(base + "/api/cart")).status === 401)
  ok("a new cart is empty", JSON.stringify(await cart(site)) === '{"items":[],"count":0,"subtotalUsdCents":0}')
  const a = await add(headset, { sku: tee, variant: "Black / M", quantity: 2 })
  ok("the headset puts two in", a.status === 200 && a.data.count === 2 && a.data.items[0].name === "Test tee <b>" && a.data.items[0].variant === 101, a.text)
  const seen = await cart(site); ok("the website shows the same cart, with the shop's own price", seen.count === 2 && seen.subtotalUsdCents === 5000 && seen.items[0].priceUsdCents === 2500, JSON.stringify(seen))
  ok("a price that is sent along is ignored", (await add(headset, { sku: tee, variant: 101, quantity: 1, price: 1, priceUsdCents: 1 })).data.subtotalUsdCents === 7500)
  await Promise.all([add(site, { sku: hood, variant: 103 }), add(headset, { sku: hood, variant: 103 }), add(headset, { sku: hood, variant: 103 })]); ok("both adding at once loses nothing", (await cart(site)).items.find((i) => i.sku === hood).quantity === 3)
  ok("ten of one piece at most", (await add(headset, { sku: tee, variant: 101, quantity: 10 })).data.items.find((i) => i.sku === tee).quantity === 10)
  ok("a piece or size that isn't sold is refused", (await add(site, { sku: "c".repeat(24), variant: 1 })).data.error === "unknown-item" && (await add(site, { sku: "nothing", variant: 101 })).data.error === "unknown-item" && (await add(site, { sku: tee, variant: 104 })).data.error === "variant")
  ok("strange amounts are refused", (await Promise.all([-1, 0, 1.5, "2", 11].map((quantity) => add(site, { sku: tee, variant: 101, quantity })))).every((r) => r.data.error === "bad"))
  ok("another website can't fill it", (await site.go("POST", "/api/cart/items", { sku: tee, variant: 101 }, { origin: "https://evil.example" })).status === 400)
  ok("setting to none takes it out", (await add(site, { sku: tee, variant: 101, quantity: 0 }, "PUT")).data.items.length === 1)
  ok("someone else's cart stays their own", (await cart(other)).count === 0)
  ok("emptied", (await site.go("DELETE", "/api/cart")).data.count === 0 && (await cart(headset)).count === 0)

  // ---------- store content without a game update
  const live = async (what, body, key, on = base) => { const r = await fetch(`${on}/api/live/${what}`, { method: body ? "POST" : "GET", headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}) }, body: body && JSON.stringify(body) }); return { status: r.status, data: await r.json().catch(() => null) } }
  const team = (what, ...args) => live("desk", { do: what, args }, TEAM)
  ok("store content is closed without its key", (await live("head", null, "", closed)).data.error === "closed")
  ok("nothing is live at first", (await live("head")).status === 404)
  ok("only the team and the daily job get in", (await live("desk", { do: "status", args: [] })).status === 403 && (await live("desk", { do: "status", args: [] }, CLOCK)).status === 403 && (await live("renew", {}, TEAM)).status === 403)
  const plugin = pluginOf("clothes-shop", 1), pak = Buffer.from("a cooked store"), blob = { cid: "bafk" + sha256(pak), sha256: sha256(pak), size: pak.length }; kept.set(blob.sha256, pak)
  const pack = { v: 1, type: "package", channel: "test", id: "clothes-shop-v1", slot: "clothes-shop", kind: "store", platform: "win64", version: 1, engine: "5.8", builds: ["b1"], plugin, open: `/${plugin}/Store`, files: [{ name: `${plugin}.pak`, ...blob }], approved: 1 }
  ok("a store is added", (await team("setStore", {}, { id: "clothes-shop", name: "Clothes shop" })).status === 200)
  ok("a package with a made-up approval is refused", (await team("submit", {}, seal("package", pack, makeKey().secret))).status === 409)
  ok("an approved one is taken", (await team("submit", {}, seal("package", pack, approval.secret))).status === 200)
  ok("a player who doesn't own the place can't publish", (await site.go("POST", "/api/live/publish", { id: pack.id })).status === 403)
  ok("the team can", (await team("publish", {}, pack.id)).status === 200)
  ok("no release before the copies are checked", (await team("release", {})).status === 409)
  ok("released once two copies are good", (await team("record", {}, { files: [{ blob: pack.files[0], good: ["one", "two"] }] })).status === 200 && (await team("release", {})).status === 200)
  const now = await live("head"), h = open("head", now.data, [head.public]); ok("the game reads a signed notice", now.status === 200 && h.seq === 1 && h.channel === "test" && kept.get(h.catalog.sha256).includes("Clothes shop"))
  ok("the daily job keeps it valid", (await live("renew", {}, CLOCK)).data.seq === 2)
}
