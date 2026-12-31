import { MOVED, pathOf } from "./public/js/content.js"

const old = { ...Object.fromEntries(Object.entries(MOVED).map(([from, to]) => ["/" + from, pathOf(to)])), "/marketplace": "/map", "/about": "/company", "/discover": "/", "/screenshots": "/showcase", "/business-advantages": "/map", "/roadmap": "/how-it-works", "/installation-guide": "/get-started", "/dashboard": "/account", "/success": "/account", "/checkout": "/cart", "/products": "/shop", "/merch": "/shop", "/faberplot/:id": "/map", "/manage-plot/:id": "/account" }
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.printify.com; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'"

// The market pages may also talk to Coinbase, which keeps the wallets made from an email address. Nothing else on the site may.
const market = csp + "; connect-src 'self' https://api.cdp.coinbase.com; frame-src https://secure-wallet.cdp.coinbase.com"

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  serverExternalPackages: ["redis", "stripe", "@solana/kit"],
  redirects: async () => Object.entries(old).map(([source, destination]) => ({ source, destination, permanent: true })).concat({ source: "/link", destination: "/account", permanent: false }),
  headers: async () => [
    { source: "/(.*)", headers: Object.entries({ "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Permissions-Policy": "camera=(), microphone=(), geolocation=()", "Content-Security-Policy": csp }).map(([key, value]) => ({ key, value })) },
    { source: "/(market|pay|wallet)", headers: [{ key: "Content-Security-Policy", value: market }] },
    { source: "/b/:file(.*-[A-Z0-9]{8}\\.js)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }, // packed code: a new version gets a new name
    { source: "/(data|fonts|img)/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    { source: "/(data|img)/(.*)", has: [{ type: "query", key: "v" }], headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }, // the number in the address changes with the files
  ],
}
