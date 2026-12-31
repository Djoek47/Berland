// The documents of live content: signing, reading and every rule about their fields. No packages needed, only Node 22.
// The game's own reader is unreal/FaberlandLive/Source/FaberlandLive/Core/LiveCore.cpp: change both together, test/ compares them.
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, sign, verify } from "node:crypto"
import { createReadStream } from "node:fs"

export class Wrong extends Error {}
export const must = (ok, text) => { if (!ok) throw new Wrong(text) }
export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex")
export async function sha256OfFile(path) {
  const h = createHash("sha256")
  for await (const part of createReadStream(path, { highWaterMark: 1 << 20 })) h.update(part)
  return h.digest("hex")
}

// ---------- keys: Ed25519. The public half is 64 hex letters and goes in the game.
export function makeKey() {
  const { privateKey } = generateKeyPairSync("ed25519")
  return { secret: privateKey.export({ type: "pkcs8", format: "pem" }), public: publicOf(privateKey) }
}
const asKey = (secret) => (typeof secret === "string" ? createPrivateKey(secret) : secret)
export const publicOf = (secret) => Buffer.from(createPublicKey(asKey(secret)).export({ format: "jwk" }).x, "base64url").toString("hex")
const readerOf = (hex) => { must(/^[0-9a-f]{64}$/.test(hex), "a public key is 64 hex letters"); return createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x: Buffer.from(hex, "hex").toString("base64url") }, format: "jwk" }) }

const message = (role, payload) => Buffer.concat([Buffer.from(`faberland-live/1/${role}\n`), payload])
/** role is "head" or "package". The signature covers it, so one can't pass for the other. */
export function seal(role, body, secret) {
  must(role === "head" || role === "package", "unknown role")
  const payload = Buffer.from(JSON.stringify(body))
  return { payload: payload.toString("base64"), signatures: [sign(null, message(role, payload), asKey(secret)).toString("base64")] }
}
export function open(role, envelope, publicKeys) {
  must(envelope && typeof envelope.payload === "string" && Array.isArray(envelope.signatures), "not a signed document")
  const payload = Buffer.from(envelope.payload, "base64"), text = message(role, payload)
  must(envelope.signatures.some((s) => publicKeys.some((k) => { try { return verify(null, text, readerOf(k), Buffer.from(s, "base64")) } catch { return false } })), `no good ${role} signature`)
  return JSON.parse(payload.toString("utf8"))
}

// ---------- fields
export const isId = (v) => typeof v === "string" && /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/.test(v)
export const isCid = (v) => typeof v === "string" && /^[A-Za-z0-9]{46,120}$/.test(v)
export const isSha = (v) => typeof v === "string" && /^[0-9a-f]{64}$/.test(v)
const isText = (v, max) => typeof v === "string" && v.length <= max && !/[\u0000-\u001f<>]/.test(v)
const isCount = (v, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= 0 && v <= max
/** https, or http to this same computer for tests. {cid} for an IPFS gateway, {sha256} for an ordinary file host. */
export const isSource = (v) => typeof v === "string" && v.length <= 300 && /^(https:\/\/|http:\/\/127\.0\.0\.1:)[A-Za-z0-9:/.\-_{}?=&]+$/.test(v) && (v.split("{cid}").length === 2) !== (v.split("{sha256}").length === 2)
const only = (o, names, what) => { for (const k of Object.keys(o)) must(names.includes(k), `${what}: unknown field "${k}"`) }

export const PLATFORMS = ["win64", "android"]
/** Place and version are in the name, so an old and a new store never share a name inside the game. */
export const pluginOf = (slot, version) => `Live_${slot.replaceAll("-", "_")}_v${version}`

export function checkBlob(b, what) {
  must(b && isCid(b.cid) && isSha(b.sha256) && isCount(b.size) && b.size > 0, `${what}: needs cid, sha256 and size`)
}
export function checkPackage(p) {
  only(p, ["v", "type", "channel", "id", "slot", "kind", "platform", "version", "engine", "builds", "plugin", "open", "files", "approved"], "package")
  must(p.v === 1 && p.type === "package" && ["test", "live"].includes(p.channel), "package: wrong v, type or channel")
  must(isId(p.id) && isId(p.slot), "package: id and slot are small letters, digits and dashes")
  must(["store", "egg"].includes(p.kind) && PLATFORMS.includes(p.platform), "package: kind is store or egg, platform is win64 or android")
  must(isCount(p.version, 1e6) && p.version > 0, "package: version starts at 1")
  must(p.plugin === pluginOf(p.slot, p.version), `package: the plugin must be called ${pluginOf(p.slot, p.version)}`)
  must(typeof p.open === "string" && p.open.startsWith(`/${p.plugin}/`) && p.open.length > p.plugin.length + 2 && p.open.length <= 300 && /^[A-Za-z0-9/_.]+$/.test(p.open) && !p.open.includes(".."), `package: what opens must be inside /${p.plugin}/`)
  must(Array.isArray(p.builds) && p.builds.length > 0 && p.builds.every(isId), "package: name the game builds it was cooked for")
  must(Array.isArray(p.files), "package: files are missing")
  for (const f of p.files) { only(f, ["name", "cid", "sha256", "size"], "file"); checkBlob(f, f.name) }
  const names = p.files.map((f) => f.name).sort().join(), base = p.plugin
  must(names === `${base}.pak` || names === `${base}.pak,${base}.ucas,${base}.utoc`, `package: the files are ${base}.pak, alone or with .utoc and .ucas`)
  must(isCount(p.approved), "package: approved is a time")
  return p
}

/** What anyone may read for good, since it goes on public IPFS. Prices are for show: the website charges its own. */
export function checkCatalog(c, packageKeys) {
  only(c, ["v", "type", "channel", "made", "stores", "eggs", "goods", "packages"], "catalog")
  must(c.v === 1 && c.type === "catalog", "catalog: wrong v or type")
  const slots = new Map(), packages = new Map()
  for (const e of c.packages) { const p = checkPackage(open("package", e, packageKeys)); must(p.channel === c.channel, `${p.id}: another channel`); must(!packages.has(p.id), `${p.id}: twice`); packages.set(p.id, p) }
  const offers = (id, kind, list) => {
    must(isId(id) && !slots.has(id), `${id}: wrong or repeated id`); slots.set(id, kind)
    must(Array.isArray(list), `${id}: packages is a list`)
    for (const x of list) { const p = packages.get(x); must(p && p.slot === id && p.kind === kind, `${id}: ${x} isn't an approved package for it`) }
  }
  for (const s of c.stores) { only(s, ["id", "egg", "name", "about", "packages"], `store ${s.id}`); must(isText(s.name, 80) && s.name && isText(s.about, 400) && (s.egg === "" || isId(s.egg)), `store ${s.id}: egg, name or about`); offers(s.id, "store", s.packages) }
  for (const e of c.eggs) { only(e, ["id", "number", "name", "about", "radius", "opens", "packages"], `egg ${e.id}`); must(isText(e.name, 80) && e.name && isText(e.about, 400) && isCount(e.number, 9999) && e.number > 0 && isCount(e.radius, 5000) && isCount(e.opens), `egg ${e.id}: number, name, about, radius or opens`); offers(e.id, "egg", e.packages) }
  must(new Set(c.eggs.map((e) => e.number)).size === c.eggs.length, "two eggs share a number")
  const skus = new Set()
  for (const g of c.goods) {
    only(g, ["sku", "kind", "name", "about", "store", "currency", "cents", "link", "picture"], `goods ${g.sku}`)
    must(isText(g.sku, 80) && g.sku && !skus.has(g.sku), `goods ${g.sku}: wrong or repeated sku`); skus.add(g.sku)
    must(["merch", "item", "rental", "listing"].includes(g.kind) && isText(g.name, 120) && g.name && isText(g.about, 1500), `goods ${g.sku}: kind, name or about`)
    must(g.store === "" || slots.has(g.store), `goods ${g.sku}: unknown store`)
    // A listing (a real car, for one) is looked at here and never sold here: a link to whoever sells it, and their asking price if they gave one.
    if (g.kind === "listing") must(g.link && ("cents" in g) === ("currency" in g) && (!("cents" in g) || (isCount(g.cents) && g.cents > 0 && /^[A-Z]{3}$/.test(g.currency))), `goods ${g.sku}: a listing needs a link to the seller`)
    else must(isCount(g.cents) && g.cents > 0 && /^[A-Z]{3}$/.test(g.currency), `goods ${g.sku}: cents and currency`)
    if (g.link) must(/^https:\/\/[^\s"<>]{3,280}$/.test(g.link), `goods ${g.sku}: link`)
    if (g.picture) checkBlob(g.picture, `goods ${g.sku}`)
  }
  return { slots, packages }
}
export function checkHead(h) {
  only(h, ["v", "type", "channel", "seq", "issued", "expires", "catalog", "sources", "withdrawn"], "head")
  must(h.v === 1 && h.type === "head" && ["test", "live"].includes(h.channel), "head: wrong v, type or channel")
  must(isCount(h.seq) && h.seq > 0 && isCount(h.issued) && isCount(h.expires) && h.expires > h.issued, "head: seq, issued or expires")
  checkBlob(h.catalog, "head: catalog")
  must(Array.isArray(h.sources) && h.sources.length > 0 && h.sources.every(isSource), "head: sources")
  must(Array.isArray(h.withdrawn) && h.withdrawn.every(isId), "head: withdrawn")
  return h
}
