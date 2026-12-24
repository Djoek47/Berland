import { addToCart, updateCartLine } from "@/lib/commerce/web"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const POST = addToCart
export const PUT = updateCartLine
