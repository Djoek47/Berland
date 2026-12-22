"use client"

import { Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import MetaverseNavbar from "@/components/metaverse-navbar"
import MetaverseFooter from "@/components/metaverse-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { connectWallet, signText } from "@/lib/commerce/walletClient"

// Opened on the phone from the QR code the headset shows. The player proves they own their
// wallet by signing a free message; the headset then gets a pass for that wallet.
function Link() {
  const params = useSearchParams()
  const [code, setCode] = useState((params.get("code") ?? "").toUpperCase())
  const [step, setStep] = useState<"start" | "busy" | "done">("start")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  async function approve() {
    setError(""); setStep("busy")
    try {
      const wallet = await connectWallet()
      setMessage("Sign the message in your wallet. It's free and moves no money.")
      const c = await fetch("/api/auth/challenge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ wallet }) })
      const challenge = await c.json()
      if (!c.ok) throw new Error(challenge.error || "Couldn't start sign-in")
      const signature = await signText(wallet, challenge.message)
      const a = await fetch("/api/link/approve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userCode: code, message: challenge.message, signature }) })
      const res = await a.json()
      if (!a.ok) throw new Error(res.error || "Couldn't link the headset")
      setMessage(`Your headset is linked to ${wallet.slice(0, 6)}…${wallet.slice(-4)}. You can go back to Faberland.`)
      setStep("done")
    } catch (e: any) {
      setError(e.shortMessage || e.message); setMessage(""); setStep("start")
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-5">
      <h1 className="text-3xl font-bold text-amber-400">Link your headset</h1>
      {step !== "done" && (
        <>
          <p className="text-zinc-400">Check that the code matches the one in your headset, then sign in with your wallet.</p>
          <Input value={code} onChange={(e) => setCode(e.target.value.toUpperCase().trim())} placeholder="Code from the headset" className="bg-zinc-900 text-center font-mono text-2xl tracking-widest" maxLength={8} />
          <Button disabled={code.length !== 8 || step === "busy"} onClick={approve} className="w-full bg-amber-500 text-black hover:bg-amber-400">Sign in with my wallet</Button>
        </>
      )}
      {message && <p className={step === "done" ? "text-lg text-green-400" : "text-amber-300"}>{message}</p>}
      {error && <p className="text-red-400">{error}</p>}
    </div>
  )
}

export default function LinkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <MetaverseNavbar />
      <main className="container flex-1 px-4 py-16">
        <Suspense fallback={<p className="text-zinc-500">Loading…</p>}>
          <Link />
        </Suspense>
      </main>
      <MetaverseFooter />
    </div>
  )
}
