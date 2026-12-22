import { loadCatalog } from "@/lib/commerce/catalogSource"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/** What's for sale (from IPFS when CATALOG_CID is set). No internal ids. */
export async function GET() {
  try {
    const catalog = await loadCatalog()
    return Response.json({ items: catalog.publicList() })
  } catch (e) {
    console.error("catalog unavailable:", e)
    return Response.json({ error: "The catalog can't be loaded right now" }, { status: 503 })
  }
}
