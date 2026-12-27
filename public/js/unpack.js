// Fetches one packed world and unpacks it. Runs beside the page in a worker, so the page never stops while a world arrives; the page does it itself where workers are not allowed.
export async function unpack(url) {
  let r = await fetch(url); if (!r.ok) throw Error(url + ' ' + r.status); let parts = await r.json(); r = null
  let size = 0; const bits = parts.map((p, i) => { const s = atob(p); parts[i] = null; const a = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) a[k] = s.charCodeAt(k); size += a.length; return a }); parts = null
  let buf; if (bits[0][0] === 31 && bits[0][1] === 139) buf = await new Response(new Blob(bits).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); else { const a = new Uint8Array(size); let o = 0; for (const b of bits) { a.set(b, o); o += b.length } buf = a.buffer }
  const hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), src = new Uint8Array(buf); let o = 4 + hl
  const take = (Type, count, comps, stride) => { const bytes = Type.BYTES_PER_ELEMENT * (Type === Uint8Array ? comps : 1), total = count * comps * Type.BYTES_PER_ELEMENT, out = new Uint8Array(total), n = total / bytes
    for (let b = 0; b < bytes; b++) for (let i = 0, k = o + b * n; i < n; i++) out[i * bytes + b] = src[k + i]; o += total
    const a = new Type(out.buffer); if (stride) for (let i = stride; i < a.length; i++) a[i] += a[i - stride]; return a }
  return { h, pos: take(Uint16Array, h.n, 3, 3), nor: take(Int16Array, h.n, 2, 2), uv: take(Int16Array, h.n, 2, 2), day: take(Uint8Array, h.n, 4), night: take(Uint8Array, h.n, 4), col: take(Uint8Array, h.n, 4), idx: take(h.wide ? Uint32Array : Uint16Array, h.i, 1, 1) }
}
if (typeof window === 'undefined' && typeof self !== 'undefined') self.onmessage = async e => { const { id, url } = e.data; if (!id) return self.postMessage({ hi: 1 }); try { const d = await unpack(url); self.postMessage({ id, d }, [d.pos, d.nor, d.uv, d.day, d.night, d.col, d.idx].map(a => a.buffer)) } catch (x) { self.postMessage({ id, bad: String(x) }) } }
