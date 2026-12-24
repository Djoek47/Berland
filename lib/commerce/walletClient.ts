"use client"

import { createPublicClient, createWalletClient, custom, http, parseAbi, type Hex } from "viem"
import { baseSepolia } from "viem/chains"

// Browser wallet helpers for the shop pages (MetaMask, Coinbase Wallet, or any wallet's in-app browser).

declare global {
  interface Window {
    ethereum?: any
  }
}

export const SHOP_CHAIN = baseSepolia // test network only until launch is approved
const CHECKOUT = process.env.NEXT_PUBLIC_CHECKOUT_ADDRESS as `0x${string}` | undefined
const USDC = process.env.NEXT_PUBLIC_USDC_ADDRESS as `0x${string}` | undefined

function wallet() {
  if (typeof window === "undefined" || !window.ethereum) throw new Error("No wallet found. Open this page in your wallet app's browser.")
  return createWalletClient({ chain: SHOP_CHAIN, transport: custom(window.ethereum) })
}

export async function connectWallet(): Promise<`0x${string}`> {
  const [address] = await wallet().requestAddresses()
  if (!address) throw new Error("The wallet shared no address")
  return address
}

export async function signText(address: `0x${string}`, message: string): Promise<Hex> {
  return wallet().signMessage({ account: address, message })
}

export interface QuoteJson {
  orderId: Hex
  buyer: `0x${string}`
  payToken: `0x${string}`
  amount: string
  action: number
  targetId: string
  quantity: string
  deadline: string
}

const ERC20 = parseAbi(["function approve(address spender, uint256 amount) returns (bool)", "function allowance(address owner, address spender) view returns (uint256)"])
const CHECKOUT_ABI = parseAbi([
  "function buy((bytes32 orderId,address buyer,address payToken,uint256 amount,uint8 action,uint256 targetId,uint256 quantity,uint64 deadline) q, bytes signature) payable",
])

/** Pays a signed quote: approves the USDC amount if needed, then calls FaberlandCheckout.buy. */
export async function payQuote(quote: QuoteJson, signature: Hex, onStep: (s: string) => void): Promise<Hex> {
  if (!CHECKOUT || !USDC) throw new Error("Crypto checkout isn't set up on this site yet")
  const w = wallet()
  const pub = createPublicClient({ chain: SHOP_CHAIN, transport: http() })
  const account = quote.buyer
  try {
    await w.switchChain({ id: SHOP_CHAIN.id })
  } catch {
    await w.addChain({ chain: SHOP_CHAIN })
  }
  const amount = BigInt(quote.amount)
  const allowance = await pub.readContract({ address: USDC, abi: ERC20, functionName: "allowance", args: [account, CHECKOUT] })
  if (allowance < amount) {
    onStep("Approve the USDC amount in your wallet")
    const h = await w.writeContract({ account, address: USDC, abi: ERC20, functionName: "approve", args: [CHECKOUT, amount] })
    await pub.waitForTransactionReceipt({ hash: h })
  }
  onStep("Confirm the payment in your wallet")
  const q = { ...quote, amount, targetId: BigInt(quote.targetId), quantity: BigInt(quote.quantity), deadline: BigInt(quote.deadline) }
  const hash = await w.writeContract({ account, address: CHECKOUT, abi: CHECKOUT_ABI, functionName: "buy", args: [q, signature] })
  onStep("Waiting for the network")
  const receipt = await pub.waitForTransactionReceipt({ hash })
  if (receipt.status !== "success") throw new Error("The payment transaction failed")
  return hash
}

/** Signs in to the website by signing a free message; the server then keeps the player signed in for 12 hours. */
export async function signInToSite(): Promise<`0x${string}`> {
  const address = await connectWallet()
  const post = async (url: string, body: unknown) => {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    const d = await r.json()
    if (!r.ok) throw new Error(d.error || "Couldn't sign in")
    return d
  }
  const { message } = await post("/api/auth/challenge", { wallet: address })
  const signature = await signText(address, message)
  await post("/api/cart/session", { message, signature })
  return address
}
