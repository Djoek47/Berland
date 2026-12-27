// Wallets made from an email address, by Coinbase's embedded wallets. The key is made and kept there for the player; neither this page nor Faberland's server ever holds it.
import { createSolanaAccount, getCurrentUser, initialize, signInWithEmail, signOut, signSolanaMessage, signSolanaTransaction, verifyEmailOTP } from "@coinbase/cdp-core"
const b64 = (u) => { let s = ""; for (const x of u) s += String.fromCharCode(x); return btoa(s) }
let ready = null
const start = (projectId) => (ready ??= initialize({ projectId, disableAnalytics: true }).catch((e) => { ready = null; throw e }))
const account = async () => (await getCurrentUser())?.solanaAccountObjects?.[0]?.address ?? null
export const signedIn = async (projectId) => { await start(projectId); return account() }
export const sendCode = async (projectId, email) => { await start(projectId); if (await getCurrentUser()) await signOut(); return (await signInWithEmail({ email })).flowId }
export const checkCode = async (flowId, otp) => { await verifyEmailOTP({ flowId, otp }); return (await account()) ?? createSolanaAccount() }
export const signText = async (solanaAccount, bytes) => (await signSolanaMessage({ solanaAccount, message: b64(bytes) })).signature
export const signPayment = async (solanaAccount, base64) => (await signSolanaTransaction({ solanaAccount, transaction: base64 })).signedTransaction
