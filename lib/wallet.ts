// Proving a wallet: the player signs a short text with it. That costs nothing, moves nothing, and never shows us a key.
// The text is made here, works once, for 10 minutes, and only for the account that asked. A typed address is never proof.
import { randomBytes } from "node:crypto"
import { redis } from "@/lib/redis"
import { isWallet, signedBy } from "@/lib/solana"

const TEXT = "faberland:wallet:", SECONDS = 600
type Kept = { account: string; wallet: string; text: string }

/** The text to sign, for this website (wallets warn when the address in it is not the page they are on), this account and this wallet. `who` is shown so nobody ties their wallet to someone else's account unknowingly. */
export async function walletText(host: string, account: string, who: string, wallet: unknown): Promise<{ id: string; text: string; expiresIn: number } | null> {
  if (!isWallet(wallet)) return null
  const id = randomBytes(24).toString("base64url"), now = new Date()
  const text = [`${host} wants you to sign in with your Solana account:`, wallet, "", `Connect this wallet to the Faberland account of ${who}. Everything the wallet owns in Faberland goes to that account. This is free and moves no money.`, "",
    `URI: https://${host}`, "Version: 1", `Nonce: ${id}`, `Issued At: ${now.toISOString()}`, `Expiration Time: ${new Date(now.getTime() + SECONDS * 1000).toISOString()}`].join("\n")
  await (await redis()).set(TEXT + id, JSON.stringify({ account, wallet, text } satisfies Kept), { expiration: { type: "EX", value: SECONDS } })
  return { id, text, expiresIn: SECONDS }
}

/** The wallet that really signed, or null. Each text is used up by the first try, right or wrong. */
export async function proveWallet(body: Record<string, unknown>, account: string): Promise<string | null> {
  const { id, signature } = body
  if (typeof id !== "string" || !/^[\w-]{32}$/.test(id) || typeof signature !== "string" || !/^[A-Za-z0-9+/]{86}==$/.test(signature)) return null
  const v = await (await redis()).getDel(TEXT + id), kept: Kept | null = v ? JSON.parse(v) : null
  return kept && kept.account === account && signedBy(kept.wallet, new TextEncoder().encode(kept.text), Buffer.from(signature, "base64")) ? kept.wallet : null
}
