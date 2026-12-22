"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import MetaverseNavbar from "@/components/metaverse-navbar"
import MetaverseFooter from "@/components/metaverse-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Item = { sku: string; kind: string; name: string; priceUsdCents: number; description?: string; image?: string; category?: string }

const money = (c: number) => `$${(c / 100).toFixed(2)}`
const label: Record<string, string> = { merch: "Shipped to you", item: "In Faberland", rental: "Access" }

export default function ShopPage() {
  const [items, setItems] = useState<Item[] | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((d) => (d.items ? setItems(d.items) : setError(d.error || "The shop can't load right now")))
      .catch(() => setError("The shop can't load right now"))
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <MetaverseNavbar />
      <main className="container flex-1 px-4 py-16">
        <h1 className="mb-2 text-4xl font-bold text-amber-400">Faberland Shop</h1>
        <p className="mb-10 text-zinc-400">Clothes shipped to your door, things to wear in Faberland, and places only you can enter.</p>
        {error && <p className="text-red-400">{error}</p>}
        {!items && !error && <p className="text-zinc-500">Loading…</p>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items?.map((it) => (
            <Card key={it.sku} className="border-amber-900/40 bg-zinc-950 text-white">
              {it.image && <img src={it.image.replace(/^ipfs:\/\//, "https://ipfs.io/ipfs/")} alt="" className="h-56 w-full rounded-t-lg object-cover" />}
              <CardHeader>
                <Badge variant="outline" className="w-fit border-amber-700 text-amber-400">{label[it.kind] ?? it.kind}</Badge>
                <CardTitle className="mt-2">{it.name}</CardTitle>
                {it.description && <CardDescription className="text-zinc-400">{it.description}</CardDescription>}
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <span className="text-xl font-semibold">{money(it.priceUsdCents)}</span>
                <Button asChild className="bg-amber-500 text-black hover:bg-amber-400">
                  <Link href={`/shop/checkout?sku=${encodeURIComponent(it.sku)}`}>Buy</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <MetaverseFooter />
    </div>
  )
}
