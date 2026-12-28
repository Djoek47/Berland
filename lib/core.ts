// The NFT side in bytes: Metaplex Core, the usual kind of NFT on Solana today. One small account for each thing, no program of our own.
// Only what Faberland uses is written here. test/nft.mjs runs every one of these on Metaplex's real program.
import { type Address, type Instruction, AccountRole, address, getAddressDecoder, getAddressEncoder, getProgramDerivedAddress } from "@solana/kit"

export const CORE = address("CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"), SYSTEM = address("11111111111111111111111111111111")
const bytesOf = getAddressEncoder(), readAddress = getAddressDecoder()
/** Numbers Metaplex gave to the parts of an NFT we use. */
const ROYALTIES = 0, TRANSFER = 3, FROZEN = 5, ATTRIBUTES = 6, BURN = 8

const num = (size: 1 | 2 | 4, v: number) => { const b = Buffer.alloc(size); b.writeUIntLE(v, 0, size); return b }
const text = (v: string) => { const b = Buffer.from(v, "utf8"); return Buffer.concat([num(4, b.length), b]) }
const NONE = Buffer.of(0), some = (b: Buffer) => Buffer.concat([Buffer.of(1), b])
const who = (a: Address) => Buffer.concat([Buffer.of(3), Buffer.from(bytesOf.encode(a))])
const list = (l: Buffer[]) => Buffer.concat([num(4, l.length), ...l])
const data = (...parts: (Buffer | number)[]) => new Uint8Array(Buffer.concat(parts.map((p) => (typeof p === "number" ? Buffer.of(p) : p))))
export type Facts = [string, string][]
const facts = (f: Facts) => Buffer.concat([Buffer.of(ATTRIBUTES), list(f.map(([k, v]) => Buffer.concat([text(k), text(v)])))])

const W = AccountRole.WRITABLE, R = AccountRole.READONLY, WS = AccountRole.WRITABLE_SIGNER, RS = AccountRole.READONLY_SIGNER
const step = (accounts: [Address, AccountRole][], d: Uint8Array): Instruction => ({ programAddress: CORE, accounts: accounts.map(([a, role]) => ({ address: a, role })), data: d })
/** Metaplex wants its own address where an optional account is left out. */
const no: [Address, AccountRole] = [CORE, R]

/** `us` pays and is the one who may make things in the collection. `bound`: it can never leave its owner, and Faberland can take it back. */
export const create = (p: { us: Address; asset: Address; collection: Address; owner: Address; name: string; uri: string; facts: Facts; bound: boolean }) => step(
  [[p.asset, WS], [p.collection, W], [p.us, RS], [p.us, WS], [p.owner, R], no, [SYSTEM, R], no],
  data(20, 0, text(p.name), text(p.uri), some(list([Buffer.concat([facts(p.facts), NONE]), ...(p.bound ? [Buffer.concat([Buffer.of(FROZEN, 1), some(who(p.us))]), Buffer.concat([Buffer.of(BURN), some(who(p.us))])] : [])])), some(list([]))))
/** The one collection every Faberland thing is in. Its royalty is what other marketplaces are asked to pay on a resale. */
export const createCollection = (p: { us: Address; collection: Address; name: string; uri: string; royaltyTo: Address; bps: number }) => step(
  [[p.collection, WS], [p.us, R], [p.us, WS], [SYSTEM, R]],
  data(21, text(p.name), text(p.uri), some(list([Buffer.concat([Buffer.of(ROYALTIES), num(2, p.bps), list([Buffer.concat([Buffer.from(bytesOf.encode(p.royaltyTo)), Buffer.of(100)])]), NONE, NONE])])), some(list([]))))
/** `by` is the owner, or us when the owner let us sell this one thing. */
export const transfer = (p: { us: Address; asset: Address; collection: Address; by: Address; to: Address }) => step(
  [[p.asset, W], [p.collection, R], [p.us, WS], [p.by, RS], [p.to, R], [SYSTEM, R], no], data(14, NONE))
/** The owner lets Faberland hand over this one thing when it is paid. Solana drops this by itself the moment the thing changes hands. */
export const allow = (p: { us: Address; asset: Address; collection: Address; owner: Address; before: boolean }) => step(
  [[p.asset, W], [p.collection, W], [p.us, WS], [p.owner, RS], [SYSTEM, R], no], p.before ? data(8, TRANSFER, who(p.us)) : data(2, TRANSFER, some(who(p.us))))
/** We give that permission back. */
export const letGo = (p: { us: Address; asset: Address; collection: Address }) => step(
  [[p.asset, W], [p.collection, W], [p.us, WS], [p.us, RS], [SYSTEM, R], no], data(10, TRANSFER))
/** Writes a thing's own record on the thing: what it is, its paint, what is fitted to it. */
export const write = (p: { us: Address; asset: Address; collection: Address; facts: Facts }) => step(
  [[p.asset, W], [p.collection, W], [p.us, WS], [p.us, RS], [SYSTEM, R], no], data(6, facts(p.facts)))
/** Only works on a bound thing. */
export const takeBack = (p: { us: Address; asset: Address; collection: Address }) => step(
  [[p.asset, W], [p.collection, W], [p.us, WS], [p.us, RS], [SYSTEM, R], no], data(12, NONE))

/** The place inside a thing where it keeps other things. Whoever owns the thing owns what is in there. */
export const insideOf = async (asset: Address) => (await getProgramDerivedAddress({ programAddress: CORE, seeds: ["mpl-core-execute", bytesOf.encode(asset)] }))[0]
/** Takes one thing out of another. Only the owner of the outer one can. */
export async function takeOut(p: { us: Address; collection: Address; holder: Address; owner: Address; asset: Address; to: Address }): Promise<Instruction> {
  const inside = await insideOf(p.holder)
  // The outer thing itself signs the move of the inner one, and pays nothing: the payer of the move is that same place, which never needs money for it.
  const move = transfer({ us: inside, asset: p.asset, collection: p.collection, by: inside, to: p.to }), inner = Buffer.from(move.data as Uint8Array)
  const rest = move.accounts!.map((a) => ({ address: a.address, role: a.address === inside ? W : a.role === WS ? W : a.role === RS ? R : a.role }))
  return { programAddress: CORE, data: data(31, num(4, inner.length), inner), accounts: [{ address: p.holder, role: W }, { address: p.collection, role: W }, { address: inside, role: R }, { address: p.us, role: WS }, { address: p.owner, role: RS }, { address: SYSTEM, role: R }, { address: CORE, role: R }, ...rest] }
}

export type Nft = { owner: Address; collection: Address | null; name: string; uri: string; facts: Record<string, string>; seller: Address | null; mayAllow: boolean; bound: boolean }
/** Reads an NFT as Solana holds it. Null: not one (any more). `seller` is who may hand it over besides its owner. */
export function readNft(bytes: Uint8Array): Nft | null {
  try {
    const b = Buffer.from(bytes); let at = 0
    const u8 = () => b.readUInt8(at++), u32 = () => { at += 4; return b.readUInt32LE(at - 4) }, u64 = () => { at += 8; return Number(b.readBigUInt64LE(at - 8)) }
    const addr = () => { at += 32; return readAddress.decode(b.subarray(at - 32, at)) }, str = () => { const n = u32(); at += n; if (at > b.length) throw 0; return b.toString("utf8", at - n, at) }
    if (u8() !== 1) return null
    const owner = addr(), kind = u8(), above = kind === 0 ? null : addr(), name = str(), uri = str()
    if (u8() === 1) at += 8
    const n: Nft = { owner, collection: kind === 2 ? above : null, name, uri, facts: {}, seller: null, mayAllow: false, bound: false }
    if (at >= b.length || u8() !== 3) return n
    at = u64(); if (u8() !== 4) return null
    for (let left = u32(); left > 0; left--) {
      const type = u8(), role = u8(), a = role === 3 ? addr() : null, from = u64(), next = at
      if (type === TRANSFER) { n.mayAllow = true; n.seller = a }
      at = from
      if (type === FROZEN && u8() === FROZEN) n.bound = u8() === 1
      if (type === ATTRIBUTES && u8() === ATTRIBUTES) for (let k = u32(); k > 0; k--) { const key = str(); n.facts[key] = str() }
      at = next
    }
    return n
  } catch { return null }
}
