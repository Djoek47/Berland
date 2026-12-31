// Store content without a game update: see docs/LIVE_CONTENT.md. Closed until LIVE_PUBLISH_KEY is set.
import { timingSafeEqual } from "node:crypto"
import { rpc } from "@/lib/db"
import { EMPTY, desk } from "@/lib/live/desk.mjs"
import { kubo, pinning } from "@/lib/live/hosts.mjs"
import { service } from "@/lib/live/service.mjs"
import { redisState } from "@/lib/live-state"
import { fail, sameSite } from "@/lib/http"
import { answer, playerFrom } from "@/lib/player"
import { redis } from "@/lib/redis"

const env = (name: string) => { const v = process.env[name]; if (!v) throw new Error(`${name} is not set`); return v }
type Person = { id: string; team?: boolean }

/** A store's id in the catalog -> its place in the accounts database. Set by the team when a store is added. */
const placeOf = async (slot: string) => (await redis()).hGet("faberland:live:places", slot)
/** The owner of the place, or whoever rents it now: what the database says, which follows the NFT. */
async function ownsPlace(slot: string, who: Person) {
  if (who.team) return true
  const place = await placeOf(slot)
  if (!place) return false
  const doors = await rpc<Record<string, { open: boolean; why: string }>>("faberland_doors_of", { p_account: who.id, p_places: [place] })
  return ["owner", "renter"].includes(doors[place]?.why ?? "")
}

/** The key in the request is the one in the settings, which has to be 32 letters or more. */
function holds(request: Request, name: string) {
  const want = process.env[name] ?? "", a = Buffer.from(request.headers.get("authorization") ?? ""), b = Buffer.from(`Bearer ${want}`)
  return want.length >= 32 && a.length === b.length && timingSafeEqual(a, b)
}

let run: ((request: Request) => Promise<Response>) | null = null
function handler() {
  if (run) return run
  // LIVE_HOSTS: the "hosts" list of live.config.json. The first one has to take bytes, over https and with its own token.
  const hosts = JSON.parse(env("LIVE_HOSTS")).map((h: any) => {
    const token = h.tokenFrom ? env(h.tokenFrom) : ""
    return h.type === "kubo" ? kubo({ ...h, headers: token ? { Authorization: `Bearer ${token}` } : {} }) : h.type === "pinning" ? pinning({ ...h, token }) : { name: h.name, source: h.source }
  })
  const d = desk({ state: redisState(EMPTY), channel: env("LIVE_CHANNEL"), headSecret: env("LIVE_PUBLISH_KEY").replaceAll("\\n", "\n"), packageKeys: env("LIVE_APPROVAL_KEYS").split(","), hosts, sources: hosts.map((h: any) => h.source), mayPublish: ownsPlace, least: 2 } as any)
  return (run = service({
    desk: d, ownsPlace,
    who: async (request: Request): Promise<Person | null> => ({ id: (await playerFrom(request)).owned.id }),
    isTeam: async (request: Request) => holds(request, "LIVE_TEAM_KEY"),
    isClock: async (request: Request) => holds(request, "CRON_SECRET"),
  } as any))
}
const closed = () => new Response(JSON.stringify({ error: "closed" }), { status: 503, headers: { "Content-Type": "application/json" } })
// The head, the team and the daily job work without accounts being open. A player's own routes go through answer().
const route = (request: Request) => (!process.env.LIVE_PUBLISH_KEY ? closed() : /\/(head|desk|renew)$/.test(new URL(request.url).pathname) ? handler()(request) : answer(async () => sameSite(request) ? handler()(request) : fail("bad")))
export const GET = route, POST = route
