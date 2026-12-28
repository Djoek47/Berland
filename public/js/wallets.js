// Every way a player can hold a wallet, behind one shape: {address, signText(text), signPayment(base64)}. Nothing here ever sees a key.
// 1. Wallets already in this browser (Phantom, Solflare, Backpack...). They announce themselves through the Wallet Standard.
// 2. A wallet made from an email address, by Coinbase. Loaded only when someone picks it.
const CHAIN = 'solana:devnet', NEEDS = ['standard:connect', 'solana:signMessage', 'solana:signTransaction']
const found = new Map(), hear = new Set()
const b64 = u => { let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s) }, un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
const fits = w => NEEDS.every(f => f in (w.features || {})) && (w.chains || []).some(c => c.startsWith('solana:'))
const register = (...list) => { for (const w of list) if (fits(w)) found.set(w.name, w); hear.forEach(f => f()); return () => {} }
addEventListener('wallet-standard:register-wallet', e => { try { e.detail({ register }) } catch {} })
dispatchEvent(new CustomEvent('wallet-standard:app-ready', { detail: { register } }))

/** Calls back now and whenever another wallet shows up. */
export const onWallets = f => { const go = () => f([...found.keys()]); hear.add(go); go(); return () => hear.delete(go) }
export const pictureOf = name => { const i = found.get(name)?.icon; return /^data:image\/(svg\+xml|png|webp|gif|jpeg)[;,]/.test(i || '') ? i : '' }

/** Opens the wallet's own window and asks the player to connect. `want` picks that address when the wallet holds several. */
export async function connect(name, want) {
  const w = found.get(name), got = (await w.features['standard:connect'].connect()).accounts, list = got?.length ? got : w.accounts
  const a = list.find(x => x.address === want) || list.find(x => (x.chains || []).some(c => c.startsWith('solana:'))) || list[0]
  if (!a) throw new Error('no account')
  return {
    name, address: a.address,
    signText: async text => b64((await w.features['solana:signMessage'].signMessage({ account: a, message: new TextEncoder().encode(text) }))[0].signature),
    signPayment: async tx => b64((await w.features['solana:signTransaction'].signTransaction({ account: a, transaction: un64(tx), chain: CHAIN }))[0].signedTransaction),
  }
}

/** On a phone, wallets live in their own app. These open this very page inside that app. */
export const inApp = url => [['Phantom', `https://phantom.com/ul/browse/${encodeURIComponent(url)}?ref=${encodeURIComponent(location.origin)}`], ['Solflare', `https://solflare.com/ul/v1/browse/${encodeURIComponent(url)}?ref=${encodeURIComponent(location.origin)}`]]
export const onPhone = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ''))

// ---------- the wallet made from an email address
const A = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
export function un58(s) { const out = [0]; for (const c of s) { let n = A.indexOf(c); if (n < 0) throw new Error('not base58'); for (let i = 0; i < out.length; i++) { n += out[i] * 58; out[i] = n & 255; n >>= 8 } while (n) { out.push(n & 255); n >>= 8 } } for (const c of s) { if (c !== '1') break; out.push(0) } return Uint8Array.from(out.reverse()) }
/** A signature is 64 bytes, written one way or the other. */
const signature = s => { if (/^[A-Za-z0-9+/]{86}==$/.test(s)) return s; const u = un58(s); return b64(u.length > 64 ? u.slice(u.length - 64) : u) }
const project = document.documentElement.dataset.emailWallet || ''
const load = () => import('./email-wallet.js')
const made = (m, address) => ({ name: 'email', address, signText: async t => signature(await m.signText(address, new TextEncoder().encode(t))), signPayment: tx => m.signPayment(address, tx) })
export const emailWallet = {
  open: project !== '',
  /** Still signed in from last time, or null. Lasts up to seven days. */
  now: async () => { const m = await load(), a = await m.signedIn(project); return a ? made(m, a) : null },
  code: async email => (await load()).sendCode(project, email),
  check: async (flow, code) => { const m = await load(); return made(m, await m.checkCode(flow, code)) },
}
