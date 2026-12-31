// The places that keep the files. Each one is a small adapter; copies() is the judge: it downloads every file back from every host and compares.
import { createHash } from "node:crypto"
import { openAsBlob } from "node:fs"
import { isCid, must, Wrong } from "./format.mjs"

const soon = (seconds) => AbortSignal.timeout(seconds * 1000)
const okay = async (res, what) => { if (!res.ok) throw new Wrong(`${what}: ${res.status} ${(await res.text()).slice(0, 200)}`); return res }

/** A Kubo node you run. api is its own RPC address, never open to the internet. */
export function kubo({ name, api, source, headers = {} }) {
  const call = async (path, body, seconds = 60) => okay(await fetch(`${api}/api/v0/${path}`, { method: "POST", headers, body, signal: soon(seconds) }), name)
  const add = async (blob) => {
    const form = new FormData(); form.append("file", blob, "file")
    const cid = (await (await call("add?cid-version=1&raw-leaves=true&pin=true&quieter=true", form, 3600)).json()).Hash
    must(isCid(cid), `${name}: no CID came back`)
    return { cid }
  }
  return {
    name, source,
    put: async (path) => add(await openAsBlob(path)),
    putBytes: (bytes) => add(new Blob([bytes])),
    /** Fetches it from the other hosts over IPFS and keeps it. */
    async keep(cid) { must(isCid(cid), "not a CID"); await call(`pin/add?arg=${cid}`, undefined, 3600) },
    async has(cid) { try { await call(`pin/ls?arg=${cid}&type=recursive`); return true } catch { return false } },
  }
}

/** Any host with the IPFS Pinning Service API: Pinata, Filebase and others. It copies by CID from the first host, so the CID can't differ. */
export function pinning({ name, endpoint, token, source, origins = [], every = 2000, tries = 300 }) {
  const call = async (path, init = {}) => (await okay(await fetch(`${endpoint}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, signal: soon(30) }), name)).json()
  const find = async (cid) => (await call(`/pins?cid=${cid}&status=queued,pinning,pinned,failed`)).results ?? []
  return {
    name, source,
    async keep(cid) {
      must(isCid(cid), "not a CID")
      let one = (await find(cid)).find((r) => r.status !== "failed") ?? (await call("/pins", { method: "POST", body: JSON.stringify({ cid, name: `faberland-${cid.slice(-8)}`, origins }) }))
      for (let i = 0; one.status !== "pinned"; i++) {
        must(one.status !== "failed" && i < tries, `${name}: could not keep ${cid} (${one.status})`)
        await new Promise((r) => setTimeout(r, every))
        one = await call(`/pins/${encodeURIComponent(one.requestid)}`)
      }
    },
    async has(cid) { return (await find(cid)).some((r) => r.status === "pinned") },
  }
}

const addressOf = (source, blob) => source.replace("{cid}", blob.cid).replace("{sha256}", blob.sha256)
/** Downloads the whole file and compares size and SHA-256. A host saying that it has it is not enough. */
export async function sends(source, blob, seconds = 600) {
  try {
    const res = await fetch(addressOf(source, blob), { signal: soon(seconds) })
    if (res.status !== 200) { await res.body?.cancel(); return { ok: false, why: `answered ${res.status}` } }
    const h = createHash("sha256"); let size = 0
    for await (const part of res.body) { size += part.length; if (size > blob.size) return { ok: false, why: "too long" }; h.update(part) }
    if (size !== blob.size) return { ok: false, why: `${size} bytes instead of ${blob.size}` }
    return h.digest("hex") === blob.sha256 ? { ok: true } : { ok: false, why: "different contents" }
  } catch (e) { return { ok: false, why: e.name === "TimeoutError" ? "too slow" : "no answer" } }
}
/** Also needed by the game: part of a file, so that a download can go on where it stopped. */
export async function sendsParts(source, blob) {
  if (blob.size < 2) return true
  const res = await fetch(addressOf(source, blob), { headers: { Range: "bytes=1-1" }, signal: soon(30) }).catch(() => null)
  const body = res ? await res.arrayBuffer().catch(() => null) : null
  return res?.status === 206 && body?.byteLength === 1
}

/** Every file on every host. least: how many good copies each file needs. */
export async function copies(blobs, hosts, least = 2, atOnce = 4) {
  const seen = new Map(blobs.map((b) => [b.sha256, b])), jobs = [...seen.values()].flatMap((b) => hosts.map((h) => [b, h])), report = new Map([...seen.values()].map((b) => [b.sha256, { blob: b, good: [], bad: [] }]))
  await Promise.all(Array.from({ length: atOnce }, async () => {
    for (let job; (job = jobs.shift()); ) { const [b, h] = job, r = await sends(h.source, b), line = report.get(b.sha256); if (r.ok) line.good.push(h.name); else line.bad.push({ host: h.name, why: r.why }) }
  }))
  const files = [...report.values()]
  return { ok: files.every((f) => f.good.length >= least), least, files }
}
/** Puts back what is missing: every host without a good copy is asked to keep the file again. */
export async function repair(report, hosts) {
  const done = []
  for (const f of report.files) for (const b of f.bad) {
    const host = hosts.find((h) => h.name === b.host)
    if (!host?.keep) { done.push({ ...b, cid: f.blob.cid, fixed: false, why: "this host has to be filled by hand" }); continue }
    try { await host.keep(f.blob.cid); const again = await sends(host.source, f.blob); done.push({ ...b, cid: f.blob.cid, fixed: again.ok, why: again.why }) } catch (e) { done.push({ ...b, cid: f.blob.cid, fixed: false, why: e.message }) }
  }
  return done
}
