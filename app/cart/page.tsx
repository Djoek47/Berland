"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ShopFrame, cardStyle, fieldStyle, money } from "@/components/shop/frame"
import { ShippingFields, missingShipping } from "@/components/shop/shipping-fields"
import { signInToSite } from "@/lib/commerce/walletClient"

type Line = {
  sku: string; variant?: string; quantity: number; name: string; kind?: string; variants?: string[]
  available: boolean; needsVariant?: boolean; priceUsdCents: number; lineTotalUsdCents: number
}
type Order = { id: string; status: string; name: string; variant?: string; quantity: number }
type CartData = { wallet: string; items: Line[]; count: number; subtotalUsdCents: number; orders: Order[] }

const STATUS: Record<string, string> = {
  paid: "Paid", fulfilling: "Getting it ready", fulfilled: "Yours in Faberland", printify_submitted: "With the printer",
  printify_in_production: "Being printed", shipped: "On its way", delivered: "Delivered", failed: "Problem, we'll sort it out",
}

export default function CartPage() {
  const [cart, setCart] = useState<CartData | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [shipping, setShipping] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState("")
  const [error, setError] = useState("")
  const latest = useRef(0)

  // Every response is the whole cart. Only the newest request's answer is shown.
  const call = useCallback(async (url: string, init?: RequestInit) => {
    const ticket = ++latest.current
    const r = await fetch(url, { cache: "no-store", headers: { "Content-Type": "application/json" }, ...init })
    const d = await r.json()
    if (ticket !== latest.current) return
    if (r.status === 401) { setSignedOut(true); setCart(null); return }
    if (!r.ok) throw new Error(d.error || "The cart can't load right now")
    setSignedOut(false); setCart(d)
  }, [])

  const run = useCallback(async (url: string, init?: RequestInit) => {
    setError("")
    try { await call(url, init) } catch (e: any) { setError(e.message) }
  }, [call])

  // Re-read while the page is open, so things added in the headset show up by themselves.
  useEffect(() => {
    run("/api/cart")
    const timer = setInterval(() => { if (!document.hidden) call("/api/cart").catch(() => {}) }, 4000)
    return () => clearInterval(timer)
  }, [run, call])

  async function signIn() {
    setError(""); setBusy("Waiting for your wallet…")
    try { await signInToSite(); await call("/api/cart") } catch (e: any) { setError(e.shortMessage || e.message) }
    setBusy("")
  }

  async function signOut() {
    await fetch("/api/cart/session", { method: "DELETE" })
    latest.current++
    setCart(null); setSignedOut(true)
  }

  const change = (line: Line, patch: { quantity?: number; newVariant?: string }) =>
    run("/api/cart/items", {
      method: "PUT",
      body: JSON.stringify({ sku: line.sku, variant: line.variant, quantity: patch.quantity ?? line.quantity, newVariant: patch.newVariant }),
    })

  async function pay() {
    setError(""); setBusy("Opening the secure card payment…")
    try {
      const r = await fetch("/api/cart/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shipping: needsShipping ? { ...shipping, country: (shipping.country || "").toUpperCase() } : undefined }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || "Checkout failed")
      window.location.href = d.url
    } catch (e: any) { setError(e.message); setBusy("") }
  }

  const needsShipping = !!cart?.items.some((i) => i.kind === "merch")
  const blocked = !!cart?.items.some((i) => !i.available || i.needsVariant) || (needsShipping && missingShipping(shipping))

  return (
    <ShopFrame>
      <h1 className="fl-h2">Your cart</h1>
      <p className="fl-sec">Everything you add in Faberland shows up here.</p>
      {error && <p style={{ color: "var(--fl-neg)" }}>{error}</p>}
      {busy && <p className="fl-gold">{busy}</p>}

      {signedOut && (
        <div style={{ marginTop: 34 }}>
          <p>Sign in with the same wallet as your headset. It's free and moves no money.</p>
          <button type="button" className="fl-btn fl-btn-primary" onClick={signIn} disabled={!!busy}>Sign in with your wallet</button>
        </div>
      )}
      {!signedOut && !cart && !error && <p className="fl-ter">Loading…</p>}

      {cart && (
        <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 13 }}>
          {!cart.items.length && <p>Your cart is empty. <Link href="/shop">See what's for sale</Link>.</p>}
          {cart.items.map((line) => (
            <div key={`${line.sku}|${line.variant ?? ""}`} style={{ ...cardStyle, display: "flex", flexWrap: "wrap", gap: 13, alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ minWidth: 200 }}>
                <div style={{ fontWeight: 600 }}>{line.name}</div>
                <div className="fl-sec">{line.available ? `${money(line.priceUsdCents)} each` : "Remove it to check out"}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 13, alignItems: "center" }}>
                {line.variants && (
                  <select aria-label="Size and colour" style={{ ...fieldStyle, width: "auto" }} value={line.needsVariant ? "" : line.variant} onChange={(e) => change(line, { newVariant: e.target.value })}>
                    {line.needsVariant && <option value="" disabled>Pick a size</option>}
                    {line.variants.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                )}
                {line.available && line.kind !== "rental" && (
                  <select aria-label="Quantity" style={{ ...fieldStyle, width: "auto" }} value={line.quantity} onChange={(e) => change(line, { quantity: Number(e.target.value) })}>
                    {Array.from({ length: 20 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
                  </select>
                )}
                <span className="fl-tabular" style={{ minWidth: 80, textAlign: "right" }}>{money(line.lineTotalUsdCents)}</span>
                <button type="button" className="fl-btn" onClick={() => change(line, { quantity: 0 })}>Remove</button>
              </div>
            </div>
          ))}

          {!!cart.items.length && (
            <div style={{ display: "flex", flexDirection: "column", gap: 21, marginTop: 21, maxWidth: 560 }}>
              <p style={{ fontSize: 21 }}>Subtotal {money(cart.subtotalUsdCents)}{needsShipping && <span className="fl-sec"> + shipping</span>}</p>
              {needsShipping && <ShippingFields value={shipping} onChange={setShipping} />}
              <button type="button" className="fl-btn fl-btn-primary" onClick={pay} disabled={blocked || !!busy}>Pay by card (test mode)</button>
            </div>
          )}

          {!!cart.orders.length && (
            <div style={{ marginTop: 34 }}>
              <h2 className="fl-h3">Your orders</h2>
              {cart.orders.map((o) => (
                <p key={o.id}>
                  <Link href={`/order/${o.id}`}>{o.name}{o.variant ? `, ${o.variant}` : ""} × {o.quantity}</Link>
                  <span className="fl-sec"> {STATUS[o.status] ?? o.status}</span>
                </p>
              ))}
            </div>
          )}

          <p className="fl-mono-help" style={{ marginTop: 34 }}>
            Signed in as {cart.wallet.slice(0, 6)}…{cart.wallet.slice(-4)}.{" "}
            <button type="button" onClick={signOut} style={{ background: "none", border: 0, padding: 0, color: "var(--fl-gold)", cursor: "pointer" }}>Sign out</button>
          </p>
        </div>
      )}
    </ShopFrame>
  )
}
