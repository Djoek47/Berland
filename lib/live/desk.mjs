// The desk: what is live now, and the only way to change it. Used by the command line and by the website.
//   Faberland approves an exact package (approve.mjs, with a key the website never has).
//   The place's owner says "make it live" (publish).
//   release() puts the catalog on the hosts, checks the copies, and only then signs the new head.
import { mkdir, open as openFile, readFile, rename, rm, stat, writeFile } from "node:fs/promises"
import { dirname } from "node:path"
import { checkCatalog, checkHead, checkPackage, isId, isSha, must, open, publicOf, seal, sha256, Wrong } from "./format.mjs"
import { copies } from "./hosts.mjs"

export const EMPTY = { v: 1, seq: 0, stores: [], eggs: [], goods: [], approvals: [], withdrawn: [], checked: {}, log: [], head: null, catalog: null }

/** Keeps the desk in one file. The website uses lib/live-state.ts instead: the same two functions. */
export function fileState(path) {
  return {
    async read() { try { return JSON.parse(await readFile(path, "utf8")) } catch (e) { if (e.code === "ENOENT") return { rev: 0, value: structuredClone(EMPTY) }; throw e } },
    /** False when someone else wrote in between. */
    async write(rev, value) {
      await mkdir(dirname(path), { recursive: true })
      const lock = `${path}.lock`
      if (Date.now() - ((await stat(lock).catch(() => null))?.mtimeMs ?? Date.now()) > 30_000) await rm(lock, { force: true }) // left by a crash
      const held = await openFile(lock, "wx").catch(() => null)
      if (!held) return false
      try {
        if ((await this.read()).rev !== rev) return false
        await writeFile(`${path}.new`, JSON.stringify({ rev: rev + 1, value }), { mode: 0o600 }); await rename(`${path}.new`, path); return true
      } finally { await held.close(); await rm(lock, { force: true }) }
    },
  }
}

/**
 * channel: "test" or "live". headSecret: the publish key. packageKeys: public halves of the approval keys.
 * hosts: from hosts.mjs, the first one can put bytes. sources: where the game downloads, best first.
 * mayPublish(slot, who): is this person the owner of the place, or Faberland? The website answers it.
 */
export function desk({ state, channel, headSecret, packageKeys, hosts, sources, mayPublish, least = 2, days = 14, fresh = 8 * 86400, now = () => Math.floor(Date.now() / 1000) }) {
  const reads = (envelope) => { const p = checkPackage(open("package", envelope, packageKeys)); must(p.channel === channel, `${p.id} was approved for the ${p.channel} channel`); return p }
  const change = async (who, what, edit) => {
    for (let i = 0; i < 20; i++) {
      const { rev, value } = await state.read(), out = await edit(value)
      value.log = [...value.log, { at: now(), who: who?.id ?? who, what }].slice(-500)
      if (await state.write(rev, value)) return out
      await new Promise((r) => setTimeout(r, 10 + Math.random() * 40))
    }
    throw new Wrong("the desk is busy, try again")
  }
  const isFresh = (c) => Boolean(c) && c.good.length >= least && c.at > now() - fresh
  const filesOf = (v) => [...new Map([...v.approvals.filter((a) => !v.withdrawn.includes(a.id)).flatMap((a) => reads(a.envelope).files), ...v.goods.flatMap((g) => g.picture ?? []), ...(v.catalog ? [v.catalog] : [])].map((b) => [b.sha256, b])).values()]
  const place = (v, slot) => v.stores.find((s) => s.id === slot) ?? v.eggs.find((e) => e.id === slot)
  const catalogOf = (v) => {
    const used = new Set([...v.stores, ...v.eggs].flatMap((p) => p.packages))
    return { v: 1, type: "catalog", channel, made: now(), stores: v.stores, eggs: v.eggs, goods: v.goods, packages: v.approvals.filter((a) => used.has(a.id)).map((a) => a.envelope) }
  }
  const headOf = (v, catalog) => ({ v: 1, type: "head", channel, seq: v.seq + 1, issued: now(), expires: now() + days * 86400, catalog, sources, withdrawn: v.withdrawn })
  const sign = (v, catalog) => { const h = checkHead(headOf(v, catalog)); v.seq = h.seq; v.catalog = catalog; v.head = seal("head", h, headSecret); return h }

  const self = {
    /** Adds or changes a store, an egg or an article. Shown after the next release(). */
    setStore: (who, s) => change(who, `store ${s.id}`, (v) => { must(!v.eggs.some((e) => e.id === s.id), "an egg has that id"); const old = v.stores.find((x) => x.id === s.id); const next = { id: s.id, egg: s.egg ?? "", name: s.name, about: s.about ?? "", packages: old?.packages ?? [] }; v.stores = [...v.stores.filter((x) => x.id !== s.id), next]; checkCatalog(catalogOf(v), packageKeys) }),
    setEgg: (who, e) => change(who, `egg ${e.id}`, (v) => { const old = v.eggs.find((x) => x.id === e.id); const next = { id: e.id, number: e.number, name: e.name, about: e.about ?? "", radius: e.radius ?? 0, opens: e.opens ?? 0, packages: old?.packages ?? [] }; v.eggs = [...v.eggs.filter((x) => x.id !== e.id), next].sort((a, b) => a.number - b.number); checkCatalog(catalogOf(v), packageKeys) }),
    setGoods: (who, goods) => change(who, "goods", (v) => { v.goods = goods; checkCatalog(catalogOf(v), packageKeys) }),

    /** Takes in an approval that Faberland signed. Nothing is live yet. */
    submit: (who, envelope) => change(who, "approval", (v) => {
      const p = reads(envelope), old = v.approvals.find((a) => a.id === p.id)
      must(!old || old.envelope.payload === envelope.payload, `${p.id} is already approved with other files: give the new one a new version`)
      must(!v.withdrawn.includes(p.id), `${p.id} was withdrawn`)
      if (!old) v.approvals.push({ id: p.id, slot: p.slot, platform: p.platform, envelope })
      return p
    }),
    /** The owner's yes. An earlier approved package can be chosen again, which is how a store goes back. */
    async publish(who, id) {
      const { value } = await state.read(), a = value.approvals.find((x) => x.id === id)
      must(a, `${id} isn't approved`)
      must(await mayPublish(a.slot, who), "this place isn't yours")
      const p = reads(a.envelope)
      return change(who, `publish ${id}`, (v) => {
        must(!v.withdrawn.includes(id), `${id} was withdrawn`)
        const where = place(v, p.slot); must(where, `${p.slot} isn't in the catalog yet`)
        // One package per platform and game build: the new one goes first, the ones for other builds stay.
        const others = where.packages.filter((x) => { const o = v.approvals.find((y) => y.id === x), q = o && reads(o.envelope); return q && x !== id && (q.platform !== p.platform || !q.builds.some((b) => p.builds.includes(b))) })
        where.packages = [id, ...others]
        return p
      })
    },
    /** Takes a package away from every player, also from those who already have it. It can't come back under the same id. The files stay on IPFS. */
    withdraw: (who, id) => change(who, `withdraw ${id}`, (v) => { must(isId(id) && v.approvals.some((a) => a.id === id), "unknown package"); if (!v.withdrawn.includes(id)) v.withdrawn.push(id); for (const p of [...v.stores, ...v.eggs]) p.packages = p.packages.filter((x) => x !== id) }),

    /** For the owner's page. */
    async packagesOf(mine) {
      const { value: v } = await state.read(), out = []
      for (const a of v.approvals) if (!v.withdrawn.includes(a.id) && (await mine(a.slot))) { const p = reads(a.envelope); out.push({ id: p.id, slot: p.slot, platform: p.platform, version: p.version, builds: p.builds, live: Boolean(place(v, p.slot)?.packages.includes(p.id)) }) }
      return out
    },
    /** Every file that is approved, shown or named by the last head. */
    async files(onlyNew = false) { const { value: v } = await state.read(); return filesOf(v).filter((b) => !onlyNew || !isFresh(v.checked[b.sha256])) },
    /**
     * Downloads files back from every host and writes down which copies were good. Large, so it runs on our own computer, not in a web request.
     * onlyNew: leave out what was checked lately.
     */
    async check(who, { onlyNew = false } = {}) {
      const report = await copies(await self.files(onlyNew), hosts, least)
      await self.record(who, report)
      return report
    },
    record: (who, report) => change(who, "copies checked", async (v) => {
      for (const f of report.files) { must(isSha(f.blob.sha256) && f.good.every((n) => hosts.some((h) => h.name === n)), "not a report"); v.checked[f.blob.sha256] = { at: now(), good: f.good } }
      const known = new Set(filesOf(v).map((b) => b.sha256)); for (const k of Object.keys(v.checked)) if (!known.has(k)) delete v.checked[k]
    }),

    /** Puts the desk live. Refuses while any file has too few good copies, and then players keep what they have. */
    async release(who) {
      const { value } = await state.read(), c = catalogOf(value), { packages } = checkCatalog(c, packageKeys), bytes = Buffer.from(JSON.stringify(c))
      const short = [...[...packages.values()].flatMap((p) => p.files), ...c.goods.flatMap((g) => g.picture ?? [])].filter((b) => !isFresh(value.checked[b.sha256]))
      must(!short.length, `not released: ${short.length} file(s) without ${least} good copies in the last check`)
      const { cid } = await hosts[0].putBytes(bytes), blob = { cid, sha256: sha256(bytes), size: bytes.length }
      for (const h of hosts.slice(1)) if (h.keep) await h.keep(cid).catch(() => {}) // what they send back is what counts
      const report = await copies([blob], hosts, least)
      must(report.ok, `not released: the catalog has only ${report.files[0].good.length} good copies`)
      return change(who, "release", (v) => {
        must(JSON.stringify({ ...catalogOf(v), made: 0 }) === JSON.stringify({ ...c, made: 0 }), "the desk changed meanwhile, release again")
        v.checked[blob.sha256] = { at: now(), good: report.files[0].good }
        return { head: sign(v, blob), report }
      })
    },
    /** A withdrawal can't wait for a host: same catalog, new head. */
    urgent: (who) => change(who, "urgent head", (v) => { must(v.catalog, "nothing is live yet"); return sign(v, v.catalog) }),
    /** Every day: the same news with a later end date. Without it players keep what they have, but get nothing new after `days`. */
    renew: () => change("clock", "renew", (v) => { must(v.catalog, "nothing is live yet"); return sign(v, v.catalog) }),
    async head() { return (await state.read()).value.head },
    async status() { const { value: v } = await state.read(); return { channel, head: v.seq, stores: v.stores.map((s) => [s.id, s.packages]), eggs: v.eggs.map((e) => [e.id, e.packages]), goods: v.goods.length, withdrawn: v.withdrawn } },
    async log() { return (await state.read()).value.log },
    keys: () => ({ head: publicOf(headSecret), packages: packageKeys }),
  }
  return self
}

/** What Faberland's own computer may ask of a desk that lives on the website. */
export const TEAM = ["setStore", "setEgg", "setGoods", "submit", "publish", "withdraw", "release", "urgent", "files", "record", "status"]
/** The same desk from afar: site is https://<website>, key is LIVE_TEAM_KEY. The files are still checked here, not by the website. */
export function farDesk({ site, key, hosts, least = 2 }) {
  const ask = async (what, args) => {
    const r = await fetch(`${site}/api/live/desk`, { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ do: what, args }), signal: AbortSignal.timeout(60_000) }), b = await r.json().catch(() => ({}))
    must(r.ok, b.text ?? `the website answered ${r.status}`); return b.out
  }
  const far = Object.fromEntries(TEAM.map((n) => [n, (...args) => ask(n, args)]))
  far.check = async (who, { onlyNew = false } = {}) => { const report = await copies(await far.files(onlyNew), hosts, least); await far.record(who, report); return report }
  return far
}
