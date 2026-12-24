import { clearCart, getCart } from "@/lib/commerce/web"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const GET = getCart
export const DELETE = clearCart
