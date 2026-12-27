// A small Solana on this computer for test/market.mjs: the real Solana engine and token program (LiteSVM), behind the handful of
// questions the site asks a Solana node. No network, no real or test coins. `chain` lets a test stop time, lose answers or drop payments.
import { createPublicKey, generateKeyPairSync, sign, verify } from "node:crypto"
import { readFileSync } from "node:fs"
import { createServer } from "node:http"
import { address, getAddressDecoder, getAddressEncoder, getBase58Decoder, getBase58Encoder, getCompiledTransactionMessageDecoder, getProgramDerivedAddress, getTransactionDecoder, getTransactionEncoder, lamports } from "@solana/kit"
import { LiteSVM } from "litesvm"

const enc = getAddressEncoder(), b58 = getBase58Decoder(), b58e = getBase58Encoder(), CORE = address("CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"), TOKEN = address("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"), ATA = address("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL")
export const USDC = address("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU"), DEVNET = "EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG", MAINNET = "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d"
export const ataOf = async (owner, mint = USDC) => (await getProgramDerivedAddress({ programAddress: ATA, seeds: [enc.encode(address(owner)), enc.encode(TOKEN), enc.encode(mint)] }))[0]

/** A made-up wallet: it signs what it is given, like Phantom would. */
export function wallet() {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519"), raw = publicKey.export({ format: "der", type: "spki" }).subarray(-32), at = getAddressDecoder().decode(raw)
  const secret = b58.decode(Buffer.concat([privateKey.export({ format: "der", type: "pkcs8" }).subarray(-32), raw]))
  return {
    at, secret, text: (t) => sign(null, Buffer.from(t), privateKey).toString("base64"),
    pay(base64) { const t = getTransactionDecoder().decode(Buffer.from(base64, "base64")); return Buffer.from(getTransactionEncoder().encode({ ...t, signatures: { ...t.signatures, [at]: sign(null, t.messageBytes, privateKey) } })).toString("base64") },
  }
}

/** `nfts`: the path of Metaplex's own program (mpl_core.so), for test/nft.mjs. */
export async function chain(port, genesis = DEVNET, nfts = "") {
  const svm = new LiteSVM().withSigverify(false).withBlockhashCheck(true), landed = new Map(), touched = new Set(), c = { slot: 5000, height: 1000, down: false, drop: false, hold: false, lose: false, before: null, sent: 0, asked: {}, landed }
  const put = (at, data, owner = TOKEN) => svm.setAccount({ address: at, data: new Uint8Array(data), executable: false, lamports: lamports(svm.minimumBalanceForRentExemption(BigInt(data.length))), programAddress: owner, space: BigInt(data.length) })
  c.mint = (at) => { const d = Buffer.alloc(82); d.writeUInt32LE(1, 0); d.fill(7, 4, 36); d.writeBigUInt64LE(10n ** 15n, 36); d[44] = 6; d[45] = 1; put(at, d) }
  /** Gives a wallet dollars (or another coin) out of thin air. */
  c.fund = async (owner, dollars, mint = USDC) => { const d = Buffer.alloc(165); d.set(enc.encode(mint), 0); d.set(enc.encode(address(owner)), 32); d.writeBigUInt64LE(BigInt(Math.round(dollars * 1e6)), 64); d[108] = 1; put(await ataOf(owner, mint), d) }
  /** Empties that wallet at the moment you call the answer. */
  c.emptyLater = async (owner) => { const at = await ataOf(owner), d = Buffer.from(svm.getAccount(at).data); d.writeBigUInt64LE(0n, 64); return () => put(at, d) }
  c.sol = (owner, n) => svm.airdrop(address(owner), lamports(BigInt(Math.round(n * 1e9))))
  c.lamports = (owner) => Number(svm.getBalance(address(owner)) ?? 0n)
  const token = (at) => { const a = svm.getAccount(at); if (!a?.exists && !a?.data) return null; const d = Buffer.from(a.data); return a.programAddress === TOKEN && d.length === 165 ? { mint: getAddressDecoder().decode(d.subarray(0, 32)), owner: getAddressDecoder().decode(d.subarray(32, 64)), amount: d.readBigUInt64LE(64) } : null }
  c.dollars = async (owner, mint = USDC) => Number(token(await ataOf(owner, mint))?.amount ?? 0n) / 1e6
  /** Blocks pass. After 150 of them a payment made before can't go through any more. */
  c.pass = (blocks) => { c.height += blocks; if (blocks >= 150) svm.expireBlockhash() }
  c.mint(USDC)
  if (nfts) svm.addProgram(CORE, new Uint8Array(readFileSync(nfts)))
  const raw = (at) => { const a = svm.getAccount(address(at)); return a?.data?.length ? { data: [Buffer.from(a.data).toString("base64"), "base64"], owner: a.programAddress, lamports: Number(a.lamports) } : null }
  c.raw = raw

  const read = (w) => { const t = getTransactionDecoder().decode(Buffer.from(w, "base64")); return { t, keys: getCompiledTransactionMessageDecoder().decode(t.messageBytes).staticAccounts } }
  const failed = (r) => typeof r.err === "function"
  const nameOf = (r) => { const e = r.err(); return typeof e === "number" ? ["AccountInUse", "AccountLoadedTwice", "AccountNotFound", "ProgramAccountNotFound", "InsufficientFundsForFee", "InvalidAccountForFee", "AlreadyProcessed", "BlockhashNotFound"][e] ?? `Error${e}` : String(e?.constructor?.name ?? e) + JSON.stringify(r.toString?.() ?? "") }
  const balances = (keys) => keys.map((k) => ({ sol: Number(svm.getBalance(k) ?? 0n), token: token(k) }))
  function land(w) {
    const { t, keys } = read(w)
    for (const [who, s] of Object.entries(t.signatures)) if (!s || !verify(null, t.messageBytes, createPublicKey({ key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(enc.encode(address(who)))]), format: "der", type: "spki" }), s)) return
    const tx = b58.decode(Object.values(t.signatures)[0]); if (landed.has(tx)) return
    const before = c.before; c.before = null; before?.()
    const pre = balances(keys), r = svm.sendTransaction(t)
    // Refused before it got into a block: as if it was never sent.
    if (failed(r) && /Blockhash|AlreadyProcessed|ForFee|AccountNotFound/.test(nameOf(r))) return
    const m = getCompiledTransactionMessageDecoder().decode(t.messageBytes), note = m.instructions.find((i) => keys[i.programAddressIndex].startsWith("Memo")), memo = note ? Buffer.from(note.data).toString() : null
    keys.forEach((k) => touched.add(k)); c.slot++
    landed.set(tx, { slot: c.slot, err: failed(r) ? { InstructionError: nameOf(r) } : null, keys, pre, post: balances(keys), memo, held: c.hold })
  }
  const rows = (x, side) => x[side].flatMap((b, accountIndex) => (b.token ? [{ accountIndex, owner: b.token.owner, mint: b.token.mint, uiTokenAmount: { amount: String(b.token.amount), decimals: 6 } }] : []))
  const answers = {
    getGenesisHash: () => genesis,
    getLatestBlockhash: () => ({ value: { blockhash: svm.latestBlockhash(), lastValidBlockHeight: c.height + 150 } }),
    getBlockHeight: () => c.height,
    getBalance: ([a]) => ({ value: c.lamports(a) }),
    getProgramAccounts: ([program, { filters }]) => ({ context: { slot: c.slot }, value: [...touched].map((pubkey) => ({ pubkey, account: raw(pubkey) })).filter(({ account: a }) => a?.owner === program && filters.every(({ memcmp: m }) => { const d = Buffer.from(a.data[0], "base64"), w = Buffer.from(b58e.encode(m.bytes)); return d.subarray(m.offset, m.offset + w.length).equals(w) })) }),
    getMultipleAccounts: ([list, how]) => how?.encoding === "base64" ? { context: { slot: c.slot }, value: list.map(raw) } : ({ value: list.map((a) => { const t = token(address(a)); return t && { data: { parsed: { info: { tokenAmount: { amount: String(t.amount) } } } } } }) }),
    simulateTransaction: ([w]) => { const r = svm.simulateTransaction(read(w).t); return { value: failed(r) ? { err: nameOf(r), logs: r.meta().logs() } : { err: null, logs: r.meta().logs() } } },
    sendTransaction: ([w]) => { c.sent++; if (!c.drop) land(w); return "ok" },
    getSignatureStatuses: ([list]) => ({ value: list.map((s) => { const x = landed.get(s); return x ? { slot: x.slot, err: x.err, confirmationStatus: x.held && c.hold ? "processed" : "finalized" } : null }) }),
    getSignaturesForAddress: ([a]) => [...landed].filter(([, x]) => x.keys.includes(a)).map(([signature, x]) => ({ signature, err: x.err, blockTime: 1798344000, memo: x.memo && `[${x.memo.length}] ${x.memo}` })),
    getTransaction: ([s]) => { const x = landed.get(s); return x && { transaction: { message: { accountKeys: x.keys.map((pubkey) => ({ pubkey })) } }, meta: { err: x.err, preBalances: x.pre.map((b) => b.sol), postBalances: x.post.map((b) => b.sol), preTokenBalances: rows(x, "pre"), postTokenBalances: rows(x, "post") } } },
  }
  const server = createServer(async (q, a) => {
    let text = ""; for await (const d of q) text += d
    const { method, params } = JSON.parse(text)
    if (c.down || c.quiet === method) return q.socket.destroy()
    c.asked[method] = (c.asked[method] ?? 0) + 1
    let body; try { body = { jsonrpc: "2.0", id: 1, result: answers[method](params) } } catch (e) { console.error("chain:", method, e); body = { jsonrpc: "2.0", id: 1, error: { code: -32000 } } }
    if (c.lose && method === "sendTransaction") { c.lose = false; return q.socket.destroy() }
    a.setHeader("content-type", "application/json"); a.end(JSON.stringify(body, (_, v) => (typeof v === "bigint" ? Number(v) : v)))
  })
  await new Promise((ok) => server.listen(port, "127.0.0.1", ok))
  c.stop = () => server.close(); c.url = `http://127.0.0.1:${port}`; c.land = land; c.hash = () => svm.latestBlockhash()
  return c
}
