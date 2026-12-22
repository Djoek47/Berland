"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import MetaverseNavbar from "@/components/metaverse-navbar"
import MetaverseFooter from "@/components/metaverse-footer"

type Order = { status: string; name: string; kind: string; quantity: number; variant?: string; method: string; amountUsdCents: number; tracking?: { url?: string; number?: string } | null }

const TEXT: Record<string, string> = {
  awaiting_payment: "Waiting for your payment to be confirmed…",
  paid: "Payment received. Getting it ready…",
  fulfilling: "Payment received. Getting it ready…",
  fulfilled: "Done. It's yours in Faberland.",
  printify_submitted: "Paid. Your order is with our printer.",
  printify_in_production: "Your order is being printed.",
  shipped: "On its way.",
  delivered: "Delivered.",
  failed: "Something went wrong with this order. We'll sort it out or refund you.",
}

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    let stop = false
    const load = async () => {
      try {
        const r = await fetch(`/api/orders/${id}`, { cache: "no-store" })
        const d = await r.json()
        if (!r.ok) throw new Error(d.error || "Order not found")
        if (!stop) setOrder(d)
        if (!stop && ["awaiting_payment", "paid", "fulfilling"].includes(d.status)) setTimeout(load, 3000)
      } catch (e: any) { if (!stop) setError(e.message) }
    }
    load()
    return () => { stop = true }
  }, [id])

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <MetaverseNavbar />
      <main className="container flex-1 px-4 py-16">
        <h1 className="mb-6 text-3xl font-bold text-amber-400">Your order</h1>
        {error && <p className="text-red-400">{error}</p>}
        {!order && !error && <p className="text-zinc-500">Loading…</p>}
        {order && (
          <div className="space-y-3">
            <p className="text-xl">{order.name}{order.variant ? `, ${order.variant}` : ""} × {order.quantity}</p>
            <p className="text-zinc-400">${(order.amountUsdCents / 100).toFixed(2)}, paid by {order.method === "card" ? "card" : "crypto"}</p>
            <p className="text-lg">{TEXT[order.status] ?? order.status}</p>
            {order.tracking?.url && <p><a className="text-amber-400 underline" href={order.tracking.url} target="_blank" rel="noreferrer">Track the parcel</a></p>}
            <p className="pt-6"><Link href="/shop" className="text-amber-400 hover:text-amber-300">Back to the shop</Link></p>
          </div>
        )}
      </main>
      <MetaverseFooter />
    </div>
  )
}
