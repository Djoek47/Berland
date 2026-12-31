// The cart that belongs to an account. The game adds to it with the headset's pass, and the website shows the same cart once the person is signed in.
// It keeps which piece and how many, never a price: prices are read from the shop each time.
import type { Owned } from "@/lib/player"
import { redis } from "@/lib/redis"
import { catalog, type Product, type Variant } from "@/lib/shop"

const CART = "faberland:cart:", DAYS_30 = 30 * 86400
export const MAX_LINES = 12, MAX_EACH = 10
export type Wanted = { sku: string; variant: number; quantity: number }

// One step inside Redis, so the headset and the website can change the cart at the same moment. Answers 0 when the cart is full.
const CHANGE = `
local now=tonumber(redis.call('HGET',KEYS[1],ARGV[1]) or '0'); local n=tonumber(ARGV[3]); if ARGV[2]=='add' then n=now+n end
if n>tonumber(ARGV[4]) then n=tonumber(ARGV[4]) end
if n<=0 then redis.call('HDEL',KEYS[1],ARGV[1]) elseif now==0 and redis.call('HLEN',KEYS[1])>=tonumber(ARGV[5]) then return 0
else redis.call('HSET',KEYS[1],ARGV[1],n) end
redis.call('EXPIRE',KEYS[1],ARGV[6]); return 1`

async function change(who: Owned, field: string, how: "add" | "set", n: number): Promise<boolean> {
  return Number(await (await redis()).eval(CHANGE, { keys: [CART + who.id], arguments: [field, how, String(n), String(MAX_EACH), String(MAX_LINES), String(DAYS_30)] })) === 1
}

/** The piece that was asked for. The size and colour come as the shop's number or as its words, "Black / M". */
async function find(sku: unknown, variant: unknown): Promise<{ product: Product; variant: Variant } | "unknown-item" | "variant"> {
  const product = (await catalog()).find((p) => p.id === sku)
  if (!product) return "unknown-item"
  const v = product.variants.find((x) => x.id === Number(variant) || x.label === variant) ?? (variant === undefined && product.variants.length === 1 ? product.variants[0] : undefined)
  return v ? { product, variant: v } : "variant"
}

export type No = "bad" | "unknown-item" | "variant" | "full"
export async function put(who: Owned, body: Record<string, unknown>, how: "add" | "set"): Promise<No | null> {
  const n = how === "add" ? (body.quantity ?? 1) : body.quantity
  if (typeof n !== "number" || !Number.isInteger(n) || n < (how === "add" ? 1 : 0) || n > MAX_EACH || typeof body.sku !== "string") return "bad"
  // Taking a piece out has to work even when it is no longer sold.
  if (n === 0) { if (!Number.isSafeInteger(Number(body.variant))) return "bad"; await change(who, `${body.sku}:${Number(body.variant)}`, "set", 0); return null }
  const f = await find(body.sku, body.variant)
  if (typeof f === "string") return f
  return (await change(who, `${f.product.id}:${f.variant.id}`, how, n)) ? null : "full"
}

export const empty = async (who: Owned) => void (await (await redis()).del(CART + who.id))

/** The cart with today's prices. A piece that left the shop stays in the list, marked, so the person sees why it cannot be bought. */
export async function view(who: Owned) {
  const [kept, sold] = await Promise.all([redis().then((r) => r.hGetAll(CART + who.id)), catalog()])
  const items = Object.entries(kept).sort(([a], [b]) => (a < b ? -1 : 1)).map(([field, q]) => {
    const [sku, id] = field.split(":"), product = sold.find((p) => p.id === sku), v = product?.variants.find((x) => x.id === Number(id)), quantity = Number(q)
    return { sku, variant: Number(id), quantity, available: !!v, name: product?.title ?? "No longer for sale", label: v?.label ?? "", image: (product?.images.find((i) => i.for.includes(Number(id))) ?? product?.images[0])?.src ?? "", priceUsdCents: v?.price ?? 0 }
  })
  return { items, count: items.reduce((n, i) => n + i.quantity, 0), subtotalUsdCents: items.reduce((n, i) => n + i.quantity * i.priceUsdCents, 0) }
}
