// The money side of the market: one payment on Solana, in USDC, from the buyer straight to the seller, with Faberland's part in the same payment.
// There is no Faberland program on Solana and nobody's money is ever kept here. Our server signs last, so no payment can happen that it did not just approve.
import { createHmac, createPrivateKey, createPublicKey, sign as edSign, verify as edVerify } from "node:crypto"
import {
  type Address, type Instruction, AccountRole, address, appendTransactionMessageInstructions, blockhash, compileTransaction, createTransactionMessage, getAddressDecoder, getAddressEncoder, getBase58Decoder, getBase58Encoder,
  getBase64EncodedWireTransaction, getCompiledTransactionMessageDecoder, getInstructionsFromCompiledTransactionMessage, getProgramDerivedAddress, getTransactionDecoder, isAddress, isOffCurveAddress, pipe, setTransactionMessageFeePayer, setTransactionMessageLifetimeUsingBlockhash,
} from "@solana/kit"
import { CORE, type Nft, readNft } from "@/lib/core"
import { Down } from "@/lib/db"

/** TEST MONEY ONLY. Real money needs the owner's yes, an outside review and a change here: see docs/MARKET.md. */
export const NETWORK = "devnet"
const GENESIS = "EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG", USDC = address("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU"), DECIMALS = 6
const TOKEN = address("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"), TOKENS_OF = address("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"), SYSTEM = address("11111111111111111111111111111111")
const MEMO = address("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"), BUDGET = address("ComputeBudget111111111111111111111111111111")
/** Phantom and others add their own safety checks to a payment before the player signs it. This is the only program they may add. */
const LIGHTHOUSE = address("L2TExMFKdjpN9kozasaurPirfHy9P8sbXoAN1qA3S95")
const UNITS = 150_000, UNIT_PRICE = 20_000n /* millionths of a lamport */, MAX_PRIORITY = 50_000n /* lamports, whatever a wallet changes */

// ---------- settings
const local = (u: URL) => u.protocol === "http:" && u.hostname === "127.0.0.1"
function url(): string | null { try { const u = new URL(process.env.SOLANA_RPC_URL ?? ""); return u.protocol === "https:" || local(u) ? u.href : null } catch { return null } }
export const isWallet = (v: unknown): v is string => typeof v === "string" && isAddress(v)

export type Signer = { address: Address; sign: (m: Uint8Array) => Uint8Array }
/** 32 secret bytes to something that signs. */
function signer(seed: Uint8Array): Signer {
  const key = createPrivateKey({ key: Buffer.concat([Buffer.from("302e020100300506032b657004220420", "hex"), seed]), format: "der", type: "pkcs8" })
  return { address: getAddressDecoder().decode(createPublicKey(key).export({ format: "der", type: "spki" }).subarray(-32)), sign: (m) => edSign(null, m, key) }
}
let payer: (Signer & { from: string }) | null = null
/** The small wallet that pays Solana's costs. It holds a few dollars of SOL and nothing else. Never the wallet that receives Faberland's money. */
function feeWallet() {
  const from = (process.env.SOLANA_FEE_KEY ?? "").trim()
  if (payer?.from === from) return payer
  try {
    const bytes = from.startsWith("[") ? Uint8Array.from(JSON.parse(from)) : new Uint8Array(getBase58Encoder().encode(from))
    if (bytes.length !== 64) return null
    const mine = signer(bytes.slice(0, 32))
    if (mine.address !== getAddressDecoder().decode(bytes.slice(32))) return null
    return (payer = { from, ...mine })
  } catch { return null }
}
/** The address a new NFT gets. Always the same one for the same thing, so nothing can be made into two NFTs, however often we try. */
export const keyFor = (thing: string): Signer => signer(createHmac("sha256", Buffer.from((process.env.SOLANA_FEE_KEY ?? "").trim())).update(`faberland nft ${thing}`).digest())
export const treasury = () => { const v = (process.env.MARKET_TREASURY ?? "").trim(); return isWallet(v) ? address(v) : null }
/** False until every setting is there, and while the two wallets are the same one. */
export const solanaOpen = () => url() !== null && feeWallet() !== null && treasury() !== null && treasury() !== feeWallet()!.address

// ---------- asking Solana
/** Down means no answer. That never means "not paid". */
async function ask<T>(method: string, params: unknown[] = []): Promise<T> {
  let data: any
  try {
    const r = await fetch(url()!, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }), cache: "no-store", signal: AbortSignal.timeout(8_000) })
    data = await r.json()
  } catch { throw new Down(method) }
  if (!data || data.error || !("result" in data)) { console.error("Solana:", method, data?.error?.code ?? "no result"); throw new Down(method) }
  return data.result
}

let checked = ""
/** Refuses to work with any chain but the test one, whatever address is in the settings. */
async function testChain() {
  if (checked === url()) return
  if ((await ask<string>("getGenesisHash")) !== GENESIS) { console.error("Solana: SOLANA_RPC_URL is not the test network. Real money is not open."); throw new Down("not the test network") }
  checked = url()!
}

const bytesOf = getAddressEncoder()
const usdcOf = async (owner: Address) => (await getProgramDerivedAddress({ programAddress: TOKENS_OF, seeds: [bytesOf.encode(owner), bytesOf.encode(TOKEN), bytesOf.encode(USDC)] }))[0]
/** Does this wallet already have a USDC account on Solana? */
export async function hasDollars(owner: string) { await testChain(); return (await ask<Held>("getMultipleAccounts", [[await usdcOf(address(owner))], { encoding: "jsonParsed", commitment: "finalized" }])).value[0] !== null }
type Held = { value: ({ data?: { parsed?: { info?: { tokenAmount?: { amount?: string }; state?: string } } } } | null)[] }

// ---------- one payment
/** `thing`: what changes hands in the very same payment, when it is an NFT. Both happen, or neither. */
export type Sale = { id: string; buyer: string; seller: string | null; total: number; fee: number; thing?: { steps: Instruction[]; signers: Signer[] } }
/** What must be opened first: the seller's or Faberland's own dollar account, when it does not exist yet. */
export type Opens = { seller: boolean; treasury: boolean }

const u64 = (n: number | bigint) => { const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(n)); return b }
async function steps(s: Sale, opens: Opens): Promise<Instruction[]> {
  const fee = feeWallet()!.address, ours = treasury()!, buyer = address(s.buyer), from = await usdcOf(buyer), units = Buffer.alloc(4); units.writeUInt32LE(s.thing ? UNITS + 60_000 : UNITS)
  const open = async (owner: Address): Promise<Instruction> => ({ programAddress: TOKENS_OF, data: Uint8Array.of(1), accounts: [{ address: fee, role: AccountRole.WRITABLE_SIGNER }, { address: await usdcOf(owner), role: AccountRole.WRITABLE }, { address: owner, role: AccountRole.READONLY }, { address: USDC, role: AccountRole.READONLY }, { address: SYSTEM, role: AccountRole.READONLY }, { address: TOKEN, role: AccountRole.READONLY }] })
  // "Checked": Solana itself refuses this unless the coin is USDC with six decimals.
  const pay = async (to: Address, amount: number): Promise<Instruction> => ({ programAddress: TOKEN, data: new Uint8Array([12, ...u64(amount), DECIMALS]), accounts: [{ address: from, role: AccountRole.WRITABLE }, { address: USDC, role: AccountRole.READONLY }, { address: await usdcOf(to), role: AccountRole.WRITABLE }, { address: buyer, role: AccountRole.READONLY_SIGNER }] })
  const out: Instruction[] = [{ programAddress: BUDGET, data: new Uint8Array([2, ...units]) }, { programAddress: BUDGET, data: new Uint8Array([3, ...u64(UNIT_PRICE)]) }]
  if (opens.seller && s.seller) out.push(await open(address(s.seller)))
  if (opens.treasury) out.push(await open(ours))
  if (s.seller && s.total > s.fee) out.push(await pay(address(s.seller), s.total - s.fee))
  if (s.fee) out.push(await pay(ours, s.fee))
  out.push(...(s.thing?.steps ?? []))
  out.push({ programAddress: MEMO, data: new TextEncoder().encode(`Faberland order ${s.id}`) })
  return out
}

export type Prepared = { transaction: string; blockhash: string; lastHeight: number; opens: Opens }
/** Makes the payment for the buyer's wallet to sign. Unsigned by us, so by itself it can do nothing. */
export async function prepare(s: Sale): Promise<Prepared | "no-funds"> {
  await testChain()
  const owners = [address(s.buyer), treasury()!, ...(s.seller ? [address(s.seller)] : [])]
  const [held, latest] = await Promise.all([
    ask<Held>("getMultipleAccounts", [await Promise.all(owners.map(usdcOf)), { encoding: "jsonParsed", commitment: "finalized" }]),
    ask<{ value: { blockhash: string; lastValidBlockHeight: number } }>("getLatestBlockhash", [{ commitment: "finalized" }]),
  ])
  const [mine, ours, theirs] = held.value
  if (BigInt(mine?.data?.parsed?.info?.tokenAmount?.amount ?? 0) < BigInt(s.total)) return "no-funds"
  const opens = { seller: s.seller !== null && !theirs, treasury: s.fee > 0 && !ours }
  const { blockhash: hash, lastValidBlockHeight } = latest.value
  return { transaction: getBase64EncodedWireTransaction(compile(await steps(s, opens), hash, lastValidBlockHeight)), blockhash: hash, lastHeight: Number(lastValidBlockHeight), opens }
}
const compile = (list: Instruction[], hash: string, height: number) => compileTransaction(pipe(createTransactionMessage({ version: 0 }), (m) => setTransactionMessageFeePayer(feeWallet()!.address, m), (m) => setTransactionMessageLifetimeUsingBlockhash({ blockhash: blockhash(hash), lastValidBlockHeight: BigInt(height) }, m), (m) => appendTransactionMessageInstructions(list, m)))

const same = (a: ArrayLike<number> = [], b: ArrayLike<number> = []) => a.length === b.length && Array.prototype.every.call(a, (v, i) => v === b[i])
const spki = (wallet: string) => createPublicKey({ key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(bytesOf.encode(address(wallet)))]), format: "der", type: "spki" })
/** Did this wallet sign exactly these bytes? */
export function signedBy(wallet: string, message: Uint8Array, signature: Uint8Array): boolean {
  try { return signature.length === 64 && edVerify(null, message, spki(wallet), signature) } catch { return false }
}

export type Ready = { wire: string; tx: string }
/** Reads what the wallet sent back. It must be the payment this order asked for: same coin, same amounts, same people, nothing slipped in. */
export const readSigned = async (s: Sale, transaction: string, issued: { blockhash: string; opens: Opens }) => readBack(transaction, issued.blockhash, s.buyer, await steps(s, issued.opens), s.thing?.signers)
/** Did `person` sign exactly these steps, and nothing else? `others` are addresses of new NFTs, which we sign for ourselves. */
export async function readBack(transaction: string, hash: string, person: string, asked: Instruction[], others: Signer[] = []): Promise<{ finish: () => Ready; wire: string } | null> {
  try {
    const raw = Buffer.from(transaction, "base64"), t = getTransactionDecoder().decode(raw), fee = feeWallet()!
    const m = getCompiledTransactionMessageDecoder().decode(t.messageBytes) as any
    if (m.version !== 0 && m.version !== "legacy") return null
    if (m.addressTableLookups?.length || m.lifetimeToken !== hash) return null
    // Exactly two people sign: we pay the network, and the player. Nobody else, except the address of an NFT that is being made.
    const must = [person, ...others.map((o) => o.address as string)]
    if (m.header.numSignerAccounts !== 1 + must.length || m.staticAccounts[0] !== fee.address || !must.every((a) => m.staticAccounts.slice(1, 1 + must.length).includes(a))) return null
    const given = getInstructionsFromCompiledTransactionMessage(m) as unknown as Instruction[], want = asked.filter((i) => i.programAddress !== BUDGET)
    let limit = 200_000n * BigInt(given.length), price = 0n, at = 0
    const seen = new Set<number>()
    for (const i of given) {
      const accounts = (i.accounts ?? []).map((a) => a.address), data = i.data ?? new Uint8Array()
      if (i.programAddress === BUDGET) {
        const b = Buffer.from(data as Uint8Array), kind = b[0]
        if (seen.has(kind) || accounts.length) return null
        seen.add(kind)
        if (kind === 2 && b.length === 5) limit = BigInt(b.readUInt32LE(1)); else if (kind === 3 && b.length === 9) price = b.readBigUInt64LE(1); else return null
      } else if (i.programAddress === LIGHTHOUSE) {
        // A wallet's own check may look at things. It may not touch the wallet that pays our costs.
        if (accounts.includes(fee.address)) return null
      } else {
        const w = want[at++]
        if (!w || w.programAddress !== i.programAddress || !same(w.data as Uint8Array, data as Uint8Array) || (w.accounts ?? []).length !== accounts.length || !(w.accounts ?? []).every((a, k) => a.address === accounts[k])) return null
      }
    }
    if (at !== want.length || (limit * price) / 1_000_000n > MAX_PRIORITY) return null
    const theirs = t.signatures[address(person)], message = new Uint8Array(t.messageBytes)
    if (!theirs || !signedBy(person, message, new Uint8Array(theirs))) return null
    const wire = (signatures: Record<string, unknown>) => getBase64EncodedWireTransaction({ ...t, signatures: { ...t.signatures, ...signatures } } as any)
    return { wire: wire({}), finish: () => { const ours = fee.sign(message); return { wire: wire({ [fee.address]: ours, ...Object.fromEntries(others.map((o) => [o.address, o.sign(message)])) }), tx: getBase58Decoder().decode(ours) } } }
  } catch { return null }
}

/** Runs the payment on Solana without doing it. Says why it would fail, so nothing is spent on one that can't work. */
export async function tryOut(wire: string): Promise<"ok" | "no-funds" | "expired" | "refused"> {
  const r = await ask<{ value: { err: unknown; logs?: string[] | null } }>("simulateTransaction", [wire, { encoding: "base64", sigVerify: false, replaceRecentBlockhash: false, commitment: "finalized" }])
  if (!r.value.err) return "ok"
  const why = JSON.stringify(r.value.err)
  if (/Blockhash/.test(why)) return "expired"
  if ((r.value.logs ?? []).some((l) => /insufficient funds/i.test(l))) return "no-funds"
  // Our own cost wallet ran dry, or something we did not expect. The team must look.
  console.error("Solana: a payment would fail:", why.slice(0, 200))
  return "refused"
}

/** Sends it on its way. No answer is fine: the order already knows this payment's number, and we look for that. */
export async function send(wire: string) { try { await ask("sendTransaction", [wire, { encoding: "base64", skipPreflight: true, maxRetries: 3 }]) } catch { /* looked up by its number */ } }

const MARGIN = 150
type Status = { slot: number; err: unknown; confirmationStatus: string } | null
const status = async (tx: string) => (await ask<{ value: Status[] }>("getSignatureStatuses", [[tx], { searchTransactionHistory: true }])).value[0]
/** What became of a payment. "never" only when Solana refused it whole, or when its time is over and Solana still has not seen it. */
export async function outcome(tx: string, lastHeight: number): Promise<{ end: "paid" | "never" | "waiting"; slot: number }> {
  await testChain()
  const read = (s: Status) => (!s ? null : { slot: s.slot, end: s.confirmationStatus !== "finalized" ? "waiting" as const : s.err ? "never" as const : "paid" as const })
  const first = read(await status(tx))
  if (first) return first
  // Order matters: first be sure its time is over, with room to spare, and only then look once more.
  if ((await ask<number>("getBlockHeight", [{ commitment: "finalized" }])) <= lastHeight + MARGIN) return { end: "waiting", slot: 0 }
  return read(await status(tx)) ?? { end: "never", slot: 0 }
}

export type Stray = { tx: string; at: number | null; order: string; came: string[] }
type Balance = { accountIndex: number; owner?: string; mint: string; uiTokenAmount: { amount: string; decimals: number } }
type Seen = { transaction: { message: { accountKeys: { pubkey: string }[] } }; meta: { preBalances: number[]; postBalances: number[]; preTokenBalances?: Balance[]; postTokenBalances?: Balance[] } } | null
/** Money that reached Faberland's wallet by itself, not through an order: typed in by hand, another coin, or a payment nobody delivered on. `known` says which ones are fine. */
export async function strays(known: (txs: string[]) => Promise<string[]>): Promise<Stray[]> {
  await testChain()
  const ours = treasury()!, account = await usdcOf(ours), out: Stray[] = []
  const lists = await Promise.all([ours, account].map((a) => ask<{ signature: string; err: unknown; blockTime: number | null; memo: string | null }[]>("getSignaturesForAddress", [a, { limit: 100, commitment: "finalized" }])))
  const all = [...new Map(lists.flat().filter((x) => !x.err).map((x) => [x.signature, x])).values()], fine = new Set(all.length ? await known(all.map((x) => x.signature)) : [])
  for (const x of all.filter((y) => !fine.has(y.signature)).slice(0, 25)) {
    const t = await ask<Seen>("getTransaction", [x.signature, { encoding: "jsonParsed", commitment: "finalized", maxSupportedTransactionVersion: 0 }]); if (!t) continue
    const at = t.transaction.message.accountKeys.findIndex((k) => k.pubkey === ours), came: string[] = [], sol = at < 0 ? 0 : t.meta.postBalances[at] - t.meta.preBalances[at]
    if (sol > 0) came.push(`${sol / 1e9} SOL`)
    for (const b of t.meta.postTokenBalances ?? []) {
      if (b.owner !== ours) continue
      const more = BigInt(b.uiTokenAmount.amount) - BigInt(t.meta.preTokenBalances?.find((p) => p.accountIndex === b.accountIndex)?.uiTokenAmount.amount ?? 0)
      if (more > 0n) came.push(`${Number(more) / 10 ** b.uiTokenAmount.decimals} ${b.mint === USDC ? "USDC" : `of another coin (${b.mint})`}`)
    }
    // Money the owner moved out is not listed.
    if (came.length) out.push({ tx: x.signature, at: x.blockTime, order: /Faberland order ([0-9a-f-]{36})/.exec(x.memo ?? "")?.[1] ?? "", came })
  }
  return out
}
/** Is there enough left to pay Solana's costs? In lamports: 1 SOL is a billion. */
export async function costsLeft() { await testChain(); return (await ask<{ value: number }>("getBalance", [feeWallet()!.address, { commitment: "finalized" }])).value }
export const feeAddress = () => feeWallet()?.address ?? ""

// ---------- NFTs (lib/core.ts knows the bytes, lib/nft.ts the rules)
/** Steps for a player's wallet to sign. We pay the network. */
export async function askFor(list: Instruction[]) {
  await testChain()
  const { value } = await ask<{ value: { blockhash: string; lastValidBlockHeight: number } }>("getLatestBlockhash", [{ commitment: "finalized" }])
  return { transaction: getBase64EncodedWireTransaction(compile(list, value.blockhash, value.lastValidBlockHeight)), blockhash: value.blockhash }
}
/** Steps only Faberland signs: making an NFT, writing on it. Sent once. Look at the NFT to know if it worked. */
export async function doOurs(list: Instruction[], others: Signer[] = []) {
  await testChain()
  const { value } = await ask<{ value: { blockhash: string; lastValidBlockHeight: number } }>("getLatestBlockhash", [{ commitment: "finalized" }]), t = compile(list, value.blockhash, value.lastValidBlockHeight), message = new Uint8Array(t.messageBytes)
  await send(getBase64EncodedWireTransaction({ ...t, signatures: { ...t.signatures, ...Object.fromEntries([feeWallet()!, ...others].map((s) => [s.address, s.sign(message)])) } } as any))
}
export const say = (text: string): Instruction => ({ programAddress: MEMO, data: new TextEncoder().encode(text) })
type Raw = { data: [string, string]; owner: string } | null
const nftIn = (a: Raw) => (a && a.owner === CORE ? readNft(Buffer.from(a.data[0], "base64")) : null)
/** These accounts as Solana holds them now, and from which moment that answer is. Null: not there. */
export async function readNfts(list: string[]): Promise<{ slot: number; nfts: (Nft | null)[] }> {
  await testChain()
  const out: (Nft | null)[] = []; let slot = Infinity
  for (let i = 0; i < list.length; i += 100) {
    const r = await ask<{ context: { slot: number }; value: Raw[] }>("getMultipleAccounts", [list.slice(i, i + 100), { encoding: "base64", commitment: "finalized" }])
    slot = Math.min(slot, r.context.slot); out.push(...r.value.map(nftIn))
  }
  return { slot, nfts: out }
}
export const isThere = async (account: string) => { await testChain(); return (await ask<{ value: Raw[] }>("getMultipleAccounts", [[account], { encoding: "base64", commitment: "finalized" }])).value[0] !== null }
/** Every NFT of one collection that this address holds, straight from Solana and not from somebody's index. */
export async function heldBy(owner: string, collection: string): Promise<{ slot: number; nfts: (Nft & { nft: string })[] }> {
  await testChain()
  const mark = (first: number, a: string) => getBase58Decoder().decode(new Uint8Array([first, ...bytesOf.encode(address(a))]))
  const r = await ask<{ context: { slot: number }; value: { pubkey: string; account: Raw }[] }>("getProgramAccounts", [CORE, { encoding: "base64", commitment: "finalized", withContext: true, filters: [{ memcmp: { offset: 0, bytes: mark(1, owner) } }, { memcmp: { offset: 33, bytes: mark(2, collection) } }] }])
  return { slot: r.context.slot, nfts: r.value.flatMap(({ pubkey, account }) => { const n = nftIn(account); return n && n.owner === owner && n.collection === collection ? [{ nft: pubkey, ...n }] : [] }) }
}
/** Can a person hold things at this address? Some addresses have no key, and what goes there never comes back. */
export const isPerson = (a: string) => isWallet(a) && !isOffCurveAddress(address(a))
