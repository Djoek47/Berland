// Messages people send through the site or their AI. Kept in Redis for up to a year.
import { hasRedis, redis } from "@/lib/redis"
import { isEmail, word } from "@/lib/http"

export const TOPICS: Record<string, string> = {
  question: "A question", tester: "I want to test Faberland", seller: "I want to sell", creator: "I want to create a world",
  store: "Help with my store", partner: "Partnership or press", problem: "Report a problem or take something down",
}
export type Message = { id: string; at: string; via: "form" | "ai"; topic: string; name: string; email: string; message: string }
const KEEP = 365 * 86400, INDEX = "requests", key = (id: string) => `request:${id}`
export const requestsOpen = hasRedis

/** A clean message, or null when something is missing or too long. */
export function readRequest(v: Record<string, unknown>) {
  const topic = word(v.topic, 40), name = word(v.name, 100), email = word(v.email, 200), message = word(v.message, 3000)
  const ok = Object.hasOwn(TOPICS, topic) && name && name.length <= 100 && isEmail(email) && message && message.length <= 3000
  return ok ? { topic, name, email, message } : null
}

export async function saveRequest(data: NonNullable<ReturnType<typeof readRequest>>, via: Message["via"]): Promise<boolean> {
  try {
    const r = await redis()
    await r.zRemRangeByScore(INDEX, 0, Date.now() - KEEP * 1000)
    if ((await r.zCard(INDEX)) >= 5000) return false
    const item: Message = { id: crypto.randomUUID(), at: new Date().toISOString(), via, ...data }
    await r.set(key(item.id), JSON.stringify(item), { expiration: { type: "EX", value: KEEP } })
    await r.zAdd(INDEX, { score: Date.now(), value: item.id })
    return true
  } catch (e) { console.error("Message not saved:", e instanceof Error ? e.message : e); return false }
}

export async function listRequests(limit = 200): Promise<Message[]> {
  const r = await redis(), ids = await r.zRange(INDEX, 0, limit - 1, { REV: true })
  return ids.length ? (await r.mGet(ids.map(key))).flatMap((v) => (v ? [JSON.parse(v) as Message] : [])) : []
}
export async function deleteRequest(id: string) {
  const r = await redis()
  await r.del(key(id)); await r.zRem(INDEX, id)
}
