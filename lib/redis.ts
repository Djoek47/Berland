// The site's own Redis (REDIS_URL in Vercel). Rentals, messages and try counters live here.
type Client = Awaited<ReturnType<typeof connect>>
let client: Promise<Client> | null = null

async function connect() {
  const { createClient } = await import("redis")
  const c = createClient({ url: process.env.REDIS_URL, socket: { connectTimeout: 3000, reconnectStrategy: false } })
  c.on("error", () => { client = null })
  c.on("end", () => { client = null })
  await c.connect()
  return c
}

export const hasRedis = () => Boolean(process.env.REDIS_URL)

/** Throws when Redis is set up but cannot be reached. */
export function redis(): Promise<Client> {
  if (!hasRedis()) throw new Error("REDIS_URL is not set")
  client ??= connect().catch((e) => { client = null; throw e })
  return client
}
