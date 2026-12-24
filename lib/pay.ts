// The one Stripe account behind the site. Rentals and the clothing shop each have their own switch for real cards.
import Stripe from "stripe"
import { hasRedis } from "@/lib/redis"

const key = () => process.env.STRIPE_SECRET_KEY ?? ""
export const testMode = () => /^(sk|rk)_test_/.test(key())
/** With a live key, a part stays closed until its own switch in Vercel says "yes". */
export const payable = (env: string) => hasRedis() && (testMode() || (/^(sk|rk)_live_/.test(key()) && process.env[env] === "yes"))

let client: Stripe | null = null
export const stripe = () => (client ??= new Stripe(key(), { httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 1, timeout: 15_000 }))
