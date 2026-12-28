import { adsAnswer, panelsNow } from "@/lib/ads"

/** What every panel shows today. The game reads this when a world loads and every few minutes after. Nothing private in it. */
export const GET = () => adsAnswer(async () => new Response(JSON.stringify({ panels: await panelsNow() }), {
  headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=30, s-maxage=30", "X-Robots-Tag": "noindex, nofollow" },
}))
