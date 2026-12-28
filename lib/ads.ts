// Advert panels on the website: the owner's check, what the game shows, and the daily totals it sends. Tables in db/006_adverts.sql.
// No money is taken here. A price is a record of what was agreed.
import { createHash } from "node:crypto"
import { type Overview, forGame } from "@/lib/ads-core"
import { Down, Refused, dbOpen, rpc } from "@/lib/db"
import { fail } from "@/lib/http"
import { pass } from "@/lib/session"

/** The owner's page uses the inbox password, with its own 12 hour pass for /adverts. */
export const owner = pass("INBOX_PASSWORD", 12, "fl_ads", "faberland-ads-v1", "/adverts")
export const adsOpen = dbOpen

export const overview = () => rpc<Overview>("faberland_ad_overview", {})
export const panelsNow = async () => (await rpc<Parameters<typeof forGame>[0][]>("faberland_ad_now", {})).map(forGame)

/** Who reported, as a hash that names nobody: the same player on the same advert always gives the same one. */
export const reporter = (account: string, advert: string) =>
  createHash("sha256").update(`faberland-ad-report:${process.env.PASS_SECRET ?? ""}:${advert}:${account}`).digest("hex").slice(0, 32)

/** What the owner reads when the database says no. */
export const SAYS: [RegExp, string][] = [
  [/panel taken/, "Someone has already bought that panel for some of those days."], [/bad start/, "The first day has to be today or later, within a year."],
  [/bad weeks/, "An advert runs for 1, 4 or 13 weeks."], [/its dates are over/, "Its dates are over, so it can't be approved."],
  [/nothing to approve|nothing waiting/, "There is nothing waiting for a check on that advert."], [/advert is hidden/, "Show it again before changing it."],
  [/advert is ended/, "That advert has ended."], [/one sentence/, "Say in one sentence what to change."], [/who checked/, "Say who checked it."],
  [/bad (picture|kind|store|destination|product|light)/, "Something in the picture, store or light isn't right."], [/unknown/, "That advert or panel isn't there any more."],
]
export const say = (e: unknown) => (e instanceof Refused ? SAYS.find(([re]) => re.test(e.message))?.[1] ?? "The database refused that." : "The database did not answer. Try again in a minute.")

/** Runs a route for the game. Every refusal is {"error": code}. */
export async function adsAnswer(run: () => Promise<Response>): Promise<Response> {
  if (!adsOpen()) return fail("closed", 503)
  try { return await run() } catch (e) {
    if (e instanceof Refused) return /unknown advert/.test(e.message) ? fail("unknown-advert", 404) : fail("bad", 400)
    if (!(e instanceof Down)) console.error("Advert route:", e instanceof Error ? e.message : "failed")
    return fail("down", 503)
  }
}
