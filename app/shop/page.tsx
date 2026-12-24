"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ShopFrame, cardStyle, money } from "@/components/shop/frame"

type Item = { sku: string; kind: string; name: string; priceUsdCents: number; description?: string; image?: string; store?: string }

const label: Record<string, string> = { merch: "Shipped to you", item: "In Faberland", rental: "Access" }

export default function ShopPage() {
  const [items, setItems] = useState<Item[] | null>(null)
  const [error, setError] = useState("")
  const [note, setNote] = useState<{ sku: string; text: string; signIn?: boolean } | null>(null)

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((d) => (d.items ? setItems(d.items) : setError(d.error || "The shop can't load right now")))
      .catch(() => setError("The shop can't load right now"))
  }, [])

  async function add(sku: string) {
    setNote(null)
    try {
      const r = await fetch("/api/cart/items", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sku }) })
      const d = await r.json()
      if (r.status === 401) return setNote({ sku, text: "Sign in first", signIn: true })
      setNote({ sku, text: r.ok ? "Added to your cart" : d.error })
    } catch {
      setNote({ sku, text: "Couldn't add it just now" })
    }
  }

  return (
    <ShopFrame>
      <h1 className="fl-h2">Faberland Shop</h1>
      <p className="fl-sec">Clothes shipped to your door, things to wear in Faberland, and places only you can enter. <Link href="/cart">Your cart</Link></p>
      {error && <p style={{ color: "var(--fl-neg)" }}>{error}</p>}
      {!items && !error && <p className="fl-ter">Loading…</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ marginTop: 34 }}>
        {items?.map((it) => (
          <div key={it.sku} style={{ ...cardStyle, display: "flex", flexDirection: "column", gap: 13 }}>
            {it.image && <img src={it.image.replace(/^ipfs:\/\//, "https://ipfs.io/ipfs/")} alt="" className="h-56 w-full rounded-lg object-cover" />}
            <span className="fl-mono fl-up fl-gold">{label[it.kind] ?? it.kind}</span>
            <h2 className="fl-h3">{it.name}</h2>
            {it.description && <p className="fl-sec" style={{ margin: 0 }}>{it.description}</p>}
            <span className="fl-tabular" style={{ fontSize: 21 }}>{money(it.priceUsdCents)}</span>
            <div style={{ display: "flex", gap: 13, marginTop: "auto" }}>
              <button type="button" className="fl-btn fl-btn-primary" onClick={() => add(it.sku)}>Add to cart</button>
              <Link href={`/shop/checkout?sku=${encodeURIComponent(it.sku)}`} className="fl-btn">Buy now</Link>
            </div>
            {note?.sku === it.sku && <p role="status" style={{ margin: 0 }}>{note.text}{note.signIn && <> · <Link href="/cart">Sign in</Link></>}</p>}
          </div>
        ))}
      </div>
    </ShopFrame>
  )
}
