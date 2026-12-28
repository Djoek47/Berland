// Three light pages, quick on a phone: /market (look, buy, sell), /pay?order=... or ?approve=... (what the headset's QR code opens) and /wallet (connect one, and what is in it).
import { connect, emailWallet, inApp, onPhone, onWallets, pictureOf } from './wallets.js'
if (/OculusBrowser|PicoBrowser|Wolvic|Quest \d/i.test(navigator.userAgent)) document.documentElement.classList.add('hs') // a headset: a big window two metres away, a pointer on a string
const $ = (q, r = document) => r.querySelector(q), box = $('#view'), title = $('h1'), lead = $('.lead')
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const SAY = {
  login: 'Log in to Faberland first.', closed: 'The market is not open yet.', down: 'That did not work. Please try again in a minute.', bad: 'That did not work. Reload the page and try again.', wait: 'Too many tries. Wait 15 minutes, then try again.', suspended: 'This account is paused. Write to us and we will look at it.',
  wallet: 'That signature did not match. Please try again.', 'has-wallet': 'This account already has another wallet.', 'no-wallet': 'Connect a wallet first.', 'sold-out': 'Someone else was faster. This is gone.', 'too-many': 'You are holding too many things without paying. Finish or let go of one first.',
  'no-funds': 'There are not enough USDC in this wallet. Nothing was paid.', 'too-slow': 'That took a little too long, so nothing was paid. Press pay again.', refused: 'Solana would not take this payment, so nothing was paid. Please try again later.', 'wrong-payment': 'This is not the payment we asked for, so nothing was sent.', expired: 'The time to pay ran out, so nothing was paid.',
  paying: 'A payment is on its way. Give it a minute.', 'seller-account': 'The seller has to open their USDC account first. Nothing was paid.', 'first-sale': 'Your first sale has to be 1 USDC or more, because it also opens your USDC account. After that, any price from 0.10.', listed: 'That is already up for sale.', 'not-tradable': 'This one stays with you. It cannot be sold.', price: 'Use a price from 0.10 to 10,000, in whole cents.', 'unknown-order': 'We could not find this. Start again.',
  'in-wallet': 'This is in a wallet, so only that wallet can move it. Send or sell it instead.', 'not-ready': 'This is still being put in your wallet. Try again in a minute.', packed: 'Take it out first.', 'no-room': 'That does not fit.', changed: 'What is inside it just changed. Look again before you pay.', done: 'This is already done.', 'other-no-wallet': 'That player has no wallet yet.', 'not-owned': 'That is not yours any more, or you do not have that many.' }
const say = e => SAY[e] || SAY.down, short = w => `${w.slice(0, 4)}...${w.slice(-4)}`, uuid = () => crypto.randomUUID(), here = new URLSearchParams(location.search)
async function api(path, body) { try { const r = await fetch('/api/' + path, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), d = await r.json(); return r.ok ? d : { ...d, error: d.error || 'down' } } catch { return { error: 'down' } } }
const head = (h, p) => { title.textContent = h; lead.textContent = p; document.title = h.replace(/\.$/, '') + ' | Faberland' }
const note = (text, bad) => { let n = $('#note'); if (!n) { n = document.createElement('p'); n.id = 'note'; n.setAttribute('role', 'status'); lead.after(n) } n.className = bad ? 'note bad' : 'note'; n.textContent = text; n.hidden = !text }
const busy = async (b, run) => { if (b?.disabled) return; if (b) b.disabled = true; try { return await run() } finally { if (b?.isConnected) b.disabled = false } }

// ---------- choosing a wallet, the same everywhere
let stopHearing = () => {}, timer = 0
/** Shows the choices in `spot` and calls `then` with the wallet the player picked. */
function choose(spot, then, want) {
  stopHearing()
  spot.innerHTML = `${emailWallet.open ? `<form class="pane" data-mail><h3>With my email</h3><p>New to crypto? We make a wallet for you. No app, no passwords, nothing to write down.</p><label>Email<input name="mail" type="email" autocomplete="email" maxlength="200" required></label><button class="btn go">Send me a code</button></form>` : ''}<div class="pane"><h3>With my own wallet</h3><div class="wallets"></div></div>`
  const list = $('.wallets', spot)
  stopHearing = onWallets(names => {
    if (!list.isConnected) return
    list.innerHTML = names.map(n => `<button class="btn" type="button" data-wallet="${esc(n)}">${pictureOf(n) ? `<img src="${esc(pictureOf(n))}" alt="" width="24" height="24">` : ''}${esc(n)}</button>`).join('')
      || (onPhone() ? `<p>Open this page in your wallet's app:</p>${inApp(location.href).map(([n, u]) => `<a class="btn" href="${esc(u)}">${n}</a>`).join('')}` : `<p>No wallet found in this browser. Phantom and Solflare both work: add one, then reload this page.</p>`)
    list.querySelectorAll('[data-wallet]').forEach(b => b.onclick = () => busy(b, async () => { let w; try { w = await connect(b.dataset.wallet, want) } catch { return note('Your wallet was not connected.', true) } await then(w) }))
  })
  const f = $('[data-mail]', spot); if (!f) return
  let flow = null
  f.onsubmit = e => { e.preventDefault(); busy($('button', f), async () => {
    try {
      if (!flow) { const mail = f.elements.mail.value; flow = await emailWallet.code(mail); $('p', f).textContent = `We sent a code to ${mail}. It opens your wallet, and it is a different code from the one you log in with.`; $('label', f).innerHTML = 'Code<input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" required>'; $('button', f).textContent = 'Open my wallet'; return f.elements.code.focus() }
      await then(await emailWallet.check(flow, f.elements.code.value.replace(/\D/g, '')))
    } catch { note(flow ? 'That code is not right, or it ran out.' : 'We could not send a code. Please try again.', true) }
  }) }
}

// ---------- /wallet
async function walletPage() {
  head('Connect a wallet.', 'Everything you own in Faberland is kept under your wallet. Connecting is free and moves no money.')
  const me = await api('inventory')
  if (me.error === 'login') { note(''); box.innerHTML = `<div class="pane"><p>Log in to Faberland first, then come back to this page.</p><a class="btn go" href="/login">Log in</a> <a class="btn" href="/signup">Create an account</a></div>`; return }
  if (me.error) return note(say(me.error), true)
  if (me.wallet) return connected(me.wallet, me)
  choose(box, async w => {
    const t = await api('account/wallet/text', { wallet: w.address }); if (t.error) return note(say(t.error), true)
    let signature; try { signature = await w.signText(t.text) } catch { return note('You did not sign, so nothing changed.', true) }
    const r = await api('account/wallet', { id: t.id, signature }); if (r.error) return note(say(r.error), true)
    note('Your wallet is connected.'); connected(r.wallet, r)
  })
}
const connected = (w, me) => { head('Your wallet is connected.', 'What you buy, win and trade now stays with it.'); box.innerHTML = `<div class="pane"><p>Your address, to send yourself USDC on Solana:</p><p><code>${esc(w)}</code></p><button class="btn" type="button" data-copy>Copy it</button> <a class="btn go" href="/market">Go to the market</a></div><div id="things"></div>`; if (me) things(me); $('[data-copy]').onclick = async e => { try { await navigator.clipboard.writeText(w); e.target.textContent = 'Copied' } catch {} } }

/** What is in the wallet: send it, pack it in a chest, take it out. Each of these ends on the page where the wallet says yes. */
function things(me) {
  const spot = $('#things'), all = me.uniqueItems; if (me.asOf === undefined || !all.length) return
  const holds = id => all.filter(u => u.inside === id), free = all.filter(u => !u.inside)
  const row = u => { const inIt = holds(u.itemId), fit = free.filter(h => h.room > holds(h.itemId).length && h.itemId !== u.itemId && !u.room && h.nft && !h.listed), can = u.nft && u.tradable && !u.listed
    return `<article class="card pane"><h3>${esc(u.name)}</h3><p>${!u.nft ? 'Being put in your wallet. You can already use it.' : u.listed ? 'For sale' : u.tradable ? 'In your wallet, as an NFT' : 'In your wallet. It stays with you.'}${u.equipped ? ', in use' : ''}</p>
      ${inIt.length ? `<p>Packed in it, and sold along with it:</p><ul>${inIt.map(c => `<li>${esc(c.name)}${can ? ` <button class="btn" type="button" data-out="${esc(c.itemId)}" data-from="${esc(u.itemId)}">Take out</button>` : ''}</li>`).join('')}</ul>` : ''}
      ${can ? `<button class="btn" type="button" data-send="${esc(u.itemId)}">Send</button>${fit.length ? `<label>Pack it in<select data-pack="${esc(u.itemId)}"><option value="">Choose</option>${fit.map(h => `<option value="${esc(h.itemId)}">${esc(h.name)}</option>`).join('')}</select></label>` : ''}` : ''}</article>` }
  spot.innerHTML = `<section><h2>What is in it</h2><div class="cards">${free.map(row).join('')}</div></section>`
  const go = async body => { const r = await api('nfts', body); if (r.error) return note(say(r.error), true); location.href = '/pay?approve=' + encodeURIComponent(r.id) }
  spot.onchange = e => { const s = e.target.closest('[data-pack]'); if (s?.value) busy(s, () => go({ do: 'pack', items: [s.dataset.pack], in: s.value })) }
  spot.onclick = e => { const b = e.target.closest('[data-send],[data-out]'); if (!b) return
    if (b.dataset.out) return void busy(b, () => go({ do: 'unpack', items: [b.dataset.out], in: b.dataset.from }))
    const f = document.createElement('form'); f.innerHTML = '<label>To which Solana address?<input name="to" autocomplete="off" maxlength="44" required></label><button class="btn go">Next</button>'; b.replaceWith(f); f.elements.to.focus()
    f.onsubmit = x => { x.preventDefault(); busy($('button', f), () => go({ do: 'send', itemId: b.dataset.send, to: f.elements.to.value.trim() })) } }
}

// ---------- /pay?approve: the owner's wallet says yes to selling, sending or packing
async function approvePage() {
  const id = here.get('approve') || '', a = await api('nfts/' + encodeURIComponent(id))
  if (a.error) { head('We could not open this.', say(a.error === 'bad' ? 'unknown-order' : a.error)); box.innerHTML = '<a class="btn" href="/wallet">Go to my wallet</a>'; return }
  asked(a)
}
function asked(a) {
  clearTimeout(timer)
  if (a.status === 'done') { stopHearing(); note(''); head(a.kind === 'sell' ? 'It is up for sale.' : 'Done.', 'If you came from your headset, you can go back to it.'); box.innerHTML = `<div class="pane"><p>${esc(a.title)}</p></div><div class="acts"><a class="btn go" href="/wallet">My wallet</a><a class="btn" href="/market">The market</a></div>`; return }
  if (a.status === 'ended') { stopHearing(); head('This request is over.', 'Nothing was changed. Start again if you still want it.'); box.innerHTML = '<a class="btn go" href="/wallet">My wallet</a>'; return }
  head(`${a.title}?`, a.text); box.innerHTML = `<dl class="rows pane"><div><dt>Your wallet</dt><dd><code>${esc(short(a.wallet))}</code></dd></div><div><dt>Costs you</dt><dd>Nothing</dd></div></dl><h2>Say yes with</h2><div id="ways"></div>`
  const ways = $('#ways'), go = w => agree(a, w); choose(ways, go, a.wallet)
  if (emailWallet.open) emailWallet.now().then(w => { if (w?.address === a.wallet && ways.isConnected) { stopHearing(); ways.innerHTML = '<button class="btn go" type="button">Yes, do it</button>'; $('button', ways).onclick = e => busy(e.target, () => go(w)) } }).catch(() => {})
}
async function agree(a, w) {
  if (w.address !== a.wallet) return note(`This belongs to the wallet ${short(a.wallet)}. You opened ${short(w.address)}.`, true)
  note('Look at it in your wallet, then approve.')
  const p = await api(`nfts/${a.id}/sign`, {}); if (p.error) { note(say(p.error), true); if (['done', 'expired'].includes(p.error)) approvePage(); return }
  let transaction; try { transaction = await w.signPayment(p.transaction) } catch { return note('You did not approve, so nothing changed.', true) }
  note('One moment.'); const r = await api(`nfts/${a.id}/sign`, { transaction, blockhash: p.blockhash })
  if (r.error && r.error !== 'down') return note(say(r.error), true)
  // Not sure yet? Ask Solana again, never guess.
  if (r.error || r.status !== 'done') { timer = setTimeout(async () => { const s = await api('nfts/' + a.id); if (!s.error && s.status === 'done') asked(s); else note('We are still waiting for Solana. Reload this page in a minute to see if it worked.') }, 2500); return }
  asked(r)
}

// ---------- /pay
async function payPage() {
  if (here.has('approve')) return approvePage()
  const id = here.get('order') || '', o = await api('market/orders/' + encodeURIComponent(id))
  if (o.error) { head('We could not open this order.', say(o.error === 'bad' ? 'unknown-order' : o.error)); box.innerHTML = '<a class="btn" href="/market">Go to the market</a>'; return }
  shown(o)
}
const bill = o => `<dl class="rows pane"><div><dt>${esc(o.name)}</dt><dd>${o.quantity > 1 ? `${o.quantity} of them` : 'One'}</dd></div>${o.contents?.length ? `<div><dt>With what is in it</dt><dd>${esc(o.contents.join(', '))}</dd></div>` : ''}<div><dt>From</dt><dd>${esc(o.seller)}</dd></div><div><dt>You pay</dt><dd><b>${esc(o.total)} USDC</b>${o.test ? ' in test money' : ''}, and no other costs</dd></div><div><dt>Your wallet</dt><dd><code>${esc(short(o.wallet))}</code></dd></div></dl>`
function shown(o) {
  clearTimeout(timer)
  if (o.status === 'paid') { stopHearing(); note(''); head('It is yours.', `${o.name} is now in what you own. If you came from your headset, you can go back to it.`); box.innerHTML = `${bill(o)}<div class="acts"><a class="btn go" href="/account">See what I own</a>${/^https:\/\/explorer\.solana\.com\//.test(o.receipt || '') ? `<a class="btn" href="${esc(o.receipt)}" rel="noreferrer">Receipt on Solana</a>` : ''}</div>`; return }
  if (o.status === 'ended') { stopHearing(); head('This order is over.', 'It was not paid in time, so nothing was charged.'); box.innerHTML = '<a class="btn go" href="/market">Back to the market</a>'; return }
  if (o.status === 'sent') { stopHearing(); note(''); head('Your payment is on its way.', 'This usually takes a second. You can close this page, and it still arrives.'); box.innerHTML = bill(o); timer = setTimeout(async () => { const r = await api('market/orders/' + o.id); shown(r.error ? o : r) }, 2000); return }
  const mins = Math.max(1, Math.round((new Date(o.until) - Date.now()) / 60000)); head(`Pay for ${o.name}.`, `We keep it for you for ${mins} more minute${mins === 1 ? '' : 's'}.`)
  box.innerHTML = `${bill(o)}<h2>Pay with</h2><div id="ways"></div>`
  const ways = $('#ways'), go = w => payWith(o, w); choose(ways, go, o.wallet)
  if (emailWallet.open) emailWallet.now().then(w => { if (w?.address === o.wallet && ways.isConnected) { stopHearing(); ways.innerHTML = '<button class="btn go" type="button">Pay now</button>'; $('button', ways).onclick = e => busy(e.target, () => go(w)) } }).catch(() => {})
}
async function payWith(o, w) {
  if (w.address !== o.wallet) return note(`This order belongs to the wallet ${short(o.wallet)}. You opened ${short(w.address)}.`, true)
  note('Check the amount in your wallet, then approve.')
  const p = await api(`market/orders/${o.id}/pay`, {}); if (p.error) { note(say(p.error), true); if (['paid', 'paying', 'expired'].includes(p.error)) payPage(); return }
  let transaction; try { transaction = await w.signPayment(p.transaction) } catch { return note('You did not approve, so nothing was paid.', true) }
  note('Paying.'); const r = await api(`market/orders/${o.id}/pay`, { transaction, blockhash: p.blockhash })
  // No clear answer? Never guess: ask what became of the order.
  if (r.error === 'down') return payPage()
  if (r.error) return note(say(r.error), true)
  shown(r)
}

// ---------- /market
const piece = (l, own) => `<article class="card pane"><h3>${esc(l.name)}</h3><p>${l.itemId ? 'One of a kind' : `${l.available} left`}${l.seller ? `, from ${esc(l.seller.name || 'a player')}` : ', from Faberland'}</p>${l.contents?.length ? `<p>With what is in it: ${esc(l.contents.join(', '))}</p>` : ''}<p class="price">${esc(l.price)} USDC</p>${own ? `<button class="btn" type="button" data-end="${esc(l.id)}">Take it down</button>` : `<button class="btn go" type="button" data-buy="${esc(l.id)}">Buy</button>`}</article>`
async function marketPage() {
  head('The market.', 'Buy from Faberland and from other players, with digital dollars (USDC).')
  const [shelf, me] = await Promise.all([api('market'), api('inventory')])
  if (shelf.error) { note(say(shelf.error), true); return }
  note(shelf.test ? 'Test mode: test money only. Nothing here costs or pays real money.' : '')
  const can = !me.error && me.wallet, mine = can ? await api('market/mine') : null, own = new Set((mine?.listings || []).map(l => l.id))
  const things = can ? [...me.items.filter(i => i.tradable && i.kind !== 'currency' && i.quantity > (i.listed || 0)).map(i => ({ sku: i.sku, name: i.name, max: i.quantity - (i.listed || 0) })), ...me.uniqueItems.filter(u => u.tradable && !u.listed && !u.inside).map(u => ({ sku: u.sku, itemId: u.itemId, name: `${u.name} (one of a kind)`, max: 1 }))] : []
  box.innerHTML = `${can ? '' : `<div class="pane"><p>${me.error === 'login' ? 'Log in and connect a wallet to buy or sell.' : 'Connect a wallet to buy or sell.'}</p><a class="btn go" href="${me.error === 'login' ? '/login' : '/wallet'}">${me.error === 'login' ? 'Log in' : 'Connect a wallet'}</a></div>`}
    <section><div class="cards" id="shelf">${shelf.listings.filter(l => !own.has(l.id)).map(l => piece(l)).join('') || '<p>Nothing is for sale right now.</p>'}</div>${shelf.next ? '<div class="acts"><button class="btn" type="button" data-more>Show more</button></div>' : ''}</section>
    ${can ? `<section><h2>Sell something</h2>${things.length ? `<form class="pane" id="sell"><label>What<select name="what">${things.map((t, i) => `<option value="${i}">${esc(t.name)}</option>`).join('')}</select></label><label>How many<input name="many" type="number" min="1" max="${things[0].max}" value="1" required></label><label>Price for one, in USDC<input name="price" inputmode="decimal" placeholder="12.50" maxlength="8" required></label><p id="get"></p><button class="btn go">Put it up for sale</button></form>` : '<p>You have nothing to sell right now.</p>'}</section>` : ''}
    ${mine?.listings?.length ? `<section><h2>What you are selling</h2><div class="cards">${mine.listings.map(l => piece(l, true)).join('')}</div></section>` : ''}
    ${mine?.orders?.length ? `<section><h2>Bought and sold</h2><dl class="rows pane">${mine.orders.map(o => `<div><dt>${esc(o.name)}</dt><dd>${o.side === 'sold' ? `Sold. You got ${esc(o.youGot)} USDC` : { paid: `Bought for ${esc(o.total)} USDC`, sent: 'Payment on its way', reserved: `<a href="/pay?order=${esc(o.id)}">Pay ${esc(o.total)} USDC</a>`, ended: 'Not paid' }[o.status]}</dd></div>`).join('')}</dl></section>` : ''}`
  const form = $('#sell'), f = form?.elements; if (form) {
    const sum = () => { const n = Number(f.price.value) * 100 * Number(f.many.value); $('#get').textContent = n > 0 ? `You get ${((Math.round(n) - Math.floor(Math.round(n) * shelf.feePercent / 100)) / 100).toFixed(2)} USDC. Faberland keeps ${shelf.feePercent}%.` : `Faberland keeps ${shelf.feePercent}% when it sells.` }
    f.what.onchange = () => { f.many.max = things[f.what.value].max; f.many.value = 1; sum() }; f.price.oninput = f.many.oninput = sum; sum()
    // One id for one press: pressing twice, or a lost answer, never lists it twice.
    let id = uuid(); form.onsubmit = e => { e.preventDefault(); busy($('button', form), async () => { const t = things[f.what.value], r = await api('market/listings', { id, sku: t.sku, ...(t.itemId ? { itemId: t.itemId } : {}), quantity: Number(f.many.value), price: f.price.value.trim() }); if (r.error === 'down') return note(say('down'), true); id = uuid(); if (r.error) return note(say(r.error), true); if (r.approve) return void (location.href = '/pay?approve=' + encodeURIComponent(new URL(r.approve).searchParams.get('approve'))); await marketPage(); note(`${t.name} is up for sale.`) }) }
  }
  let next = shelf.next; const more = $('[data-more]'); if (more) more.onclick = () => busy(more, async () => { const r = await api('market?before=' + next); if (r.error) return note(say(r.error), true); $('#shelf').insertAdjacentHTML('beforeend', r.listings.filter(l => !own.has(l.id)).map(l => piece(l)).join('')); next = r.next; if (!next) more.remove() })
  box.onclick = e => { const b = e.target.closest('[data-buy],[data-end]'); if (!b) return
    if (b.dataset.end) return void busy(b, async () => { const r = await api('market/listings/' + b.dataset.end, { end: true }); if (r.error) return note(say(r.error), true); await marketPage(); note('It is down, and free to use again.') })
    if (!can) return void (location.href = me.error === 'login' ? '/login' : '/wallet')
    busy(b, async () => { const r = await api('market/orders', { id: uuid(), listing: b.dataset.buy, quantity: 1 }); if (r.error) return note(say(r.error), true); history.pushState({}, '', '/pay?order=' + r.id); box.onclick = null; shown(r); scrollTo(0, 0) }) }
}
addEventListener('popstate', () => location.reload())
;({ '/market': marketPage, '/pay': payPage, '/wallet': walletPage })[location.pathname.replace(/\/$/, '')]?.()
