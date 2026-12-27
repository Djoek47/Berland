// The place for wallet sign-in, which is built separately. Until `proveWallet` is filled in, /api/account/wallet answers "closed".
//
// It gets the JSON the page sent and the signed-in account's id, and gives back the wallet that really signed, or null. It must:
//  - make the text to sign on the server, with this website's address, the account id, a random number and a time;
//  - accept that random number once, within 10 minutes, and only for the account it was made for;
//  - check the signature against that text, for ordinary wallets and for contract wallets (EIP-1271);
//  - never take a typed address as proof, and never ask for a private key or a recovery phrase.
// Linking itself (faberland_link_wallet) is done: it keeps one wallet per account, and moves a wallet with everything in it.
export type ProveWallet = (body: Record<string, unknown>, account: string) => Promise<string | null>
export const proveWallet: ProveWallet | null = null as ProveWallet | null
