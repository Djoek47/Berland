import { rpc } from "@/lib/db"
import { fail, json, readJson } from "@/lib/http"
import { answer, fromSite, ownedBy, shown } from "@/lib/player"
import { proveWallet } from "@/lib/wallet"

/** Ties a wallet to the signed-in account, once the wallet has signed. See lib/wallet.ts. */
export const POST = (request: Request) => answer(async () => {
  if (!proveWallet) return fail("closed", 503)
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await fromSite(request), wallet = (await proveWallet(body, owned.id))?.toLowerCase()
  if (!wallet || !/^0x[0-9a-f]{40}$/.test(wallet)) return fail("wallet", 400, cookies)
  const account = await rpc<string>("faberland_link_wallet", { p_account: owned.id, p_wallet: wallet })
  return json(shown((await ownedBy(account)) ?? owned), 200, cookies)
})
