// The website's side, as plain Request -> Response, so that it runs in a Next.js route and in a test. See docs/LIVE_CONTENT.md.
import { TEAM } from "./desk.mjs"
import { Wrong } from "./format.mjs"

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store", ...headers } })

/**
 * who(request): { id } of the signed-in person, or null. isTeam(request): Faberland's own computer, by its key. isClock(request): the daily job.
 * GET  /api/live/head      what the game asks every minute. No sign-in, cached for 20 seconds.
 * GET  /api/live/mine      a place owner's approved packages, and which one is live
 * POST /api/live/publish   {id}: the owner's yes
 * POST /api/live/desk      {do, args}: Faberland only. What live.mjs sends
 * POST /api/live/renew     the daily job
 */
export function service({ desk, who, isTeam, isClock, ownsPlace }) {
  return async (request) => {
    const path = new URL(request.url).pathname.split("/").pop(), get = request.method === "GET"
    try {
      if (path === "head" && get) {
        const head = await desk.head()
        return head ? json(head, 200, { "Cache-Control": "public, max-age=0, s-maxage=20, stale-while-revalidate=60" }) : json({ error: "nothing-live" }, 404)
      }
      if (path === "renew" && !get) { if (!(await isClock(request))) return json({ error: "forbidden" }, 403); return json({ seq: (await desk.renew()).seq }) }
      if (path === "desk" && !get) {
        if (!(await isTeam(request))) return json({ error: "forbidden" }, 403)
        const b = await request.json().catch(() => null)
        if (!TEAM.includes(b?.do) || !Array.isArray(b.args)) return json({ error: "bad" }, 400)
        // Whoever holds the key is Faberland, whatever name was sent.
        const args = ["files", "status"].includes(b.do) ? b.args : [{ id: "faberland", team: true }, ...b.args.slice(1)]
        return json({ out: (await desk[b.do](...args)) ?? null })
      }
      const person = await who(request)
      if (!person) return json({ error: "login" }, 401)
      if (path === "mine" && get) return json({ packages: await desk.packagesOf((slot) => ownsPlace(slot, person)) })
      const body = get ? null : await request.json().catch(() => null)
      if (typeof body?.id !== "string") return json({ error: "bad" }, 400)
      if (path === "publish") { await desk.publish(person, body.id); const { head } = await desk.release(person); return json({ ok: true, seq: head.seq }) }
      return json({ error: "unknown" }, 404)
    } catch (e) {
      if (e instanceof Wrong) return json({ error: "refused", text: e.message }, e.message.includes("isn't yours") ? 403 : 409)
      return json({ error: "down" }, 503)
    }
  }
}
