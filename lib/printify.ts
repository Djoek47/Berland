// The Printify API (https://developers.printify.com), only the calls this shop needs. The token never leaves the server.
import { createHmac, timingSafeEqual } from "node:crypto"

const env = (k: string) => (process.env[k] ?? "").trim()
export const hasPrintify = () => Boolean(env("PRINTIFY_API_TOKEN") && /^\d+$/.test(env("PRINTIFY_SHOP_ID")))
export const autoPrint = () => ["yes", "true"].includes(env("PRINTIFY_SEND_TO_PRODUCTION").toLowerCase())

/** `unsure` means Printify may have done it all the same: look before doing it again. */
export class PrintifyError extends Error {
  constructor(message: string, readonly status: number) { super(message) }
  get unsure() { return this.status === 0 || this.status >= 500 }
}

async function call<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(`https://api.printify.com/v1${path}`, {
      method, signal: AbortSignal.timeout(15_000), cache: "no-store",
      headers: { Authorization: `Bearer ${env("PRINTIFY_API_TOKEN")}`, "Content-Type": "application/json", "User-Agent": "Faberland-Shop" },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch { throw new PrintifyError("Printify did not answer", 0) }
  const text = await res.text().catch(() => "")
  if (!res.ok) throw new PrintifyError(`Printify said ${res.status}: ${text.replace(/\s+/g, " ").slice(0, 200)}`, res.status)
  try { return (text ? JSON.parse(text) : {}) as T } catch { throw new PrintifyError("Printify sent something unreadable", 0) }
}
const shop = <T>(path: string, method?: string, body?: unknown) => call<T>(`/shops/${env("PRINTIFY_SHOP_ID")}${path}`, method, body)

export type PfyVariant = { id: number; title: string; price: number; cost?: number; is_enabled: boolean; is_available: boolean; is_default?: boolean; options: number[] }
export type PfyProduct = {
  id: string; title: string; description: string; blueprint_id: number; print_provider_id: number
  options: { name: string; type: string; values: { id: number; title: string; colors?: string[] }[] }[]
  variants: PfyVariant[]; images: { src: string; variant_ids: number[]; is_default?: boolean; position?: string }[]
}
export type PfyOrder = { id: string; status: string; external_id?: string; label?: string; metadata?: { shop_order_id?: string | number; shop_order_label?: string }; total_price?: number; total_shipping?: number; shipments?: { carrier: string; number: string; url: string; delivered_at?: string | null }[] }
export type PfyAddress = { first_name: string; last_name: string; email: string; phone: string; country: string; region: string; address1: string; address2: string; city: string; zip: string }
export type PfyShipping = { profiles: { variant_ids: number[]; first_item: { cost: number }; additional_items: { cost: number }; countries: string[] }[] }

export async function allProducts(): Promise<PfyProduct[]> {
  const list: PfyProduct[] = []
  for (let page = 1; page <= 10; page++) {
    const r = await shop<{ data?: PfyProduct[]; last_page?: number }>(`/products.json?limit=50&page=${page}`)
    list.push(...(r.data ?? []))
    if (page >= (r.last_page ?? 1)) break
  }
  return list
}
export const oneProduct = (id: string) => shop<PfyProduct>(`/products/${id}.json`)
export const shippingOf = (blueprint: number, provider: number) => call<PfyShipping>(`/catalog/blueprints/${blueprint}/print_providers/${provider}/shipping.json`)
export const getOrder = (id: string) => shop<PfyOrder>(`/orders/${id}.json`)
export const sendToPrint = (id: string) => shop(`/orders/${id}/send_to_production.json`, "POST", {})
export const createOrder = (external: string, label: string, lines: { product_id: string; variant_id: number; quantity: number }[], to: PfyAddress) =>
  shop<{ id: string }>("/orders.json", "POST", { external_id: external, label, line_items: lines, shipping_method: 1, send_shipping_notification: true, address_to: to })
/** Looks through the newest orders for one we may already have sent. */
export async function findOrder(external: string): Promise<PfyOrder | null> {
  for (let page = 1; page <= 3; page++) {
    const r = await shop<{ data?: PfyOrder[]; last_page?: number }>(`/orders.json?limit=50&page=${page}`)
    const hit = (r.data ?? []).find((o) => o.external_id === external || String(o.metadata?.shop_order_id ?? "") === external)
    if (hit) return hit
    if (page >= (r.last_page ?? 1)) break
  }
  return null
}
/** Tells Printify a product pressed "Publish" there is now on the site, so it stops showing as publishing. */
export const published = (id: string, handle: string) => shop(`/products/${id}/publishing_succeeded.json`, "POST", { external: { id, handle } })

const TOPICS = ["order:updated", "order:sent-to-production", "order:shipment:created", "order:shipment:delivered", "product:publish:started", "product:deleted"]
/** Asks Printify to tell this site when something changes. Safe to run twice. */
export async function connect(site: string): Promise<number> {
  const url = `${site}/api/webhooks/printify`, have = await shop<{ topic: string; url: string }[]>("/webhooks.json")
  const missing = TOPICS.filter((t) => !have.some((w) => w.topic === t && w.url === url))
  for (const topic of missing) await shop("/webhooks.json", "POST", { topic, url, secret: env("PRINTIFY_WEBHOOK_SECRET") })
  return missing.length
}

export const hookSecret = () => env("PRINTIFY_WEBHOOK_SECRET").length >= 16
export function signed(body: string, header: string | null) {
  if (!hookSecret() || !header) return false
  const good = Buffer.from("sha256=" + createHmac("sha256", env("PRINTIFY_WEBHOOK_SECRET")).update(body).digest("hex")), given = Buffer.from(header)
  return good.length === given.length && timingSafeEqual(good, given)
}
