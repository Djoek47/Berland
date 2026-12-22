import { getShop } from "@/lib/commerce/shop"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const { commerce } = await getShop()
    return Response.json(await commerce.publicOrder(id))
  } catch (e: any) {
    const status = typeof e?.status === "number" ? e.status : 503
    return Response.json({ error: status === 503 ? "Unavailable" : e.message }, { status })
  }
}
