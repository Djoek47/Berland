import { NextResponse, type NextRequest } from "next/server"

// Test, debug and reset tools stay available on localhost, but on the live site they answer
// "not found" unless the request carries the admin token (ADMIN_TOKEN, set only in Vercel).
const PROTECTED = [
  "/api/reset-database",
  "/api/debug-database",
  "/api/persist-database",
  "/api/test-image",
  "/api/test-rental-process",
  "/api/test-renewal-process",
  "/reset",
  "/test-expiring",
]

export function middleware(req: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next()
  const path = req.nextUrl.pathname
  if (!PROTECTED.some((p) => path === p || path.startsWith(p + "/"))) return NextResponse.next()
  const token = process.env.ADMIN_TOKEN
  if (token && token.length >= 24 && req.headers.get("x-admin-token") === token) return NextResponse.next()
  return new NextResponse("Not found", { status: 404 })
}

export const config = {
  matcher: [
    "/api/reset-database/:path*",
    "/api/debug-database/:path*",
    "/api/persist-database/:path*",
    "/api/test-image/:path*",
    "/api/test-rental-process/:path*",
    "/api/test-renewal-process/:path*",
    "/reset/:path*",
    "/test-expiring/:path*",
  ],
}
