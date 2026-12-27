import { rpc } from "@/lib/db"
import { fail, json, readJson } from "@/lib/http"
import { fresh } from "@/lib/nft"
import { answer, fromSite, ownedBy, shown } from "@/lib/player"
import { proveWallet } from "@/lib/wallet"

/** Ties a wallet to the signed-in account, once the wallet has signed the text from ./text: {id, signature (base64)}. See lib/wallet.ts. */
export const POST = (request: Request) => answer(async () => {
  const body = await readJson(request)
  if (!body) return fail("bad")
  const { owned, cookies } = await fromSite(request), wallet = await proveWallet(body, owned.id)
  if (!wallet) return fail("wallet", 400, cookies)
  const account = await rpc<string>("faberland_link_wallet", { p_account: owned.id, p_wallet: wallet })
  return json(shown(await fresh((await ownedBy(account)) ?? owned, "all")), 200, cookies)
})
