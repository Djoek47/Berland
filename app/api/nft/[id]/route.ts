import { page } from "@/lib/nft"
import { answer } from "@/lib/player"

/** What wallets and marketplaces show for one of our NFTs. Open to everyone. */
export const GET = (_: Request, { params }: { params: Promise<{ id: string }> }) => answer(async () => {
  const p = await page((await params).id)
  return Response.json(p ?? { error: "unknown-item" }, { status: p ? 200 : 404, headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": p ? "public, max-age=60" : "no-store" } })
})
