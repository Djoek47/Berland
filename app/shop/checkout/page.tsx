"use client"

import { Suspense, useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import MetaverseNavbar from "@/components/metaverse-navbar"
import MetaverseFooter from "@/components/metaverse-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { connectWallet, payQuote } from "@/lib/commerce/walletClient"

type Item = {
  sku: string; kind: "merch" | "item" | "rental"; name: string; priceUsdCents: number; description?: string
  variants?: string[]; needsWallet: boolean; needsShipping: boolean
}

const money = (c: number) => `$${(c / 100).toFixed(2)}`
const cryptoEnabled = process.env.NEXT_PUBLIC_CRYPTO_CHECKOUT === "on"
const FIELDS: [string, string, boolean][] = [
  ["firstName", "First name", true], ["lastName", "Last name", true], ["email", "Email", true], ["phone", "Phone", false],
  ["address1", "Address", true], ["address2", "Apartment, suite", false], ["city", "City", true],
  ["region", "Province or state", true], ["zip", "Postal code", true], ["country", "Country code (CA, US…)", true],
]

function Checkout() {
  const params = useSearchParams()
  const router = useRouter()
  const sku = params.get("sku") ?? ""
  const [item, setItem] = useState<Item | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [variant, setVariant] = useState("")
  const [wallet, setWallet] = useState("")
  const [shipping, setShipping] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/catalog").then((r) => r.json()).then((d) => {
      const found = (d.items as Item[] | undefined)?.find((i) => i.sku === sku)
      if (!found) setError("This item isn't for sale.")
      else {
        setItem(found)
        if (found.variants?.length) setVariant(found.variants[0])
      }
    }).catch(() => setError("The shop can't load right now."))
  }, [sku])

  const missing = useMemo(() => {
    if (!item) return "item"
    if (item.needsWallet && !wallet) return "wallet"
    if (item.needsShipping) {
      if (!variant) return "size"
      for (const [k, , req] of FIELDS) if (req && !shipping[k]?.trim()) return k
    }
    return ""
  }, [item, wallet, variant, shipping])

  const body = () => ({
    sku, quantity: item?.kind === "rental" ? 1 : quantity,
    wallet: wallet || undefined,
    variant: item?.needsShipping ? variant : undefined,
    shipping: item?.needsShipping ? { ...shipping, country: (shipping.country || "").toUpperCase() } : undefined,
  })

  async function payByCard() {
    setError(""); setBusy("Opening the secure card payment…")
    try {
      const r = await fetch("/api/checkout/card", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body()) })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || "Checkout failed")
      window.location.href = d.url
    } catch (e: any) { setError(e.message); setBusy("") }
  }

  async function payByCrypto() {
    setError(""); setBusy("Preparing your order…")
    try {
      const r = await fetch("/api/checkout/crypto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body()) })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error || "Checkout failed")
      await payQuote(d.quote, d.signature, setBusy)
      router.push(`/order/${d.orderId}`)
    } catch (e: any) { setError(e.shortMessage || e.message); setBusy("") }
  }

  if (!item) return <p className={error ? "text-red-400" : "text-zinc-500"}>{error || "Loading…"}</p>

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h1 className="mb-2 text-3xl font-bold text-amber-400">{item.name}</h1>
        {item.description && <p className="mb-6 text-zinc-400">{item.description}</p>}
        <p className="text-2xl font-semibold">{money(item.priceUsdCents)}{item.needsShipping && <span className="text-base text-zinc-400"> + shipping</span>}</p>
        {item.kind === "item" && <p className="mt-4 text-sm text-zinc-400">You'll find it in Faberland on the wallet below.</p>}
        {item.kind === "rental" && <p className="mt-4 text-sm text-zinc-400">Only the wallet below can enter. Nothing renews automatically.</p>}
      </div>

      <div className="space-y-5">
        {item.kind !== "rental" && (
          <div>
            <Label htmlFor="qty">Quantity</Label>
            <Input id="qty" type="number" min={1} max={20} value={quantity} onChange={(e) => setQuantity(Math.min(20, Math.max(1, Number(e.target.value) || 1)))} className="bg-zinc-900" />
          </div>
        )}
        {item.variants && (
          <div>
            <Label htmlFor="variant">Size and colour</Label>
            <select id="variant" value={variant} onChange={(e) => setVariant(e.target.value)} className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 p-2">
              {item.variants.map((v) => <option key={v}>{v}</option>)}
            </select>
          </div>
        )}
        <div>
          <Label>Wallet {item.needsWallet ? "(receives it)" : "(optional, gets the version you can wear in Faberland)"}</Label>
          <div className="mt-1 flex gap-2">
            <Input value={wallet} onChange={(e) => setWallet(e.target.value.trim())} placeholder="0x…" className="bg-zinc-900 font-mono" />
            <Button type="button" variant="outline" onClick={async () => { try { setWallet(await connectWallet()) } catch (e: any) { setError(e.message) } }}>Connect</Button>
          </div>
        </div>
        {item.needsShipping && (
          <div className="grid grid-cols-2 gap-3">
            {FIELDS.map(([k, l, req]) => (
              <div key={k} className={k === "address1" || k === "email" ? "col-span-2" : ""}>
                <Label htmlFor={k}>{l}{req ? "" : " (optional)"}</Label>
                <Input id={k} value={shipping[k] ?? ""} onChange={(e) => setShipping({ ...shipping, [k]: e.target.value })} className="bg-zinc-900" autoComplete={k === "address1" ? "address-line1" : k === "zip" ? "postal-code" : k} />
              </div>
            ))}
            <p className="col-span-2 text-xs text-zinc-500">Shipping is worked out by our printer and added before you pay.</p>
          </div>
        )}
        {error && <p className="text-red-400">{error}</p>}
        {busy && <p className="text-amber-300">{busy}</p>}
        <div className="flex flex-col gap-3">
          <Button disabled={!!missing || !!busy} onClick={payByCard} className="bg-amber-500 text-black hover:bg-amber-400">Pay by card</Button>
          {cryptoEnabled && (
            <Button disabled={!!missing || !!busy || !wallet} variant="outline" onClick={payByCrypto}>Pay with USDC (test network)</Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <MetaverseNavbar />
      <main className="container flex-1 px-4 py-16">
        <Suspense fallback={<p className="text-zinc-500">Loading…</p>}>
          <Checkout />
        </Suspense>
      </main>
      <MetaverseFooter />
    </div>
  )
}
