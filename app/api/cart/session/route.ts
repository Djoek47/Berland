import { signIn, signOut } from "@/lib/commerce/web"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const POST = signIn
export const DELETE = signOut
