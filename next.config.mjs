const old = { "/marketplace": "/spaces", "/about": "/company", "/discover": "/", "/screenshots": "/showcase", "/business-advantages": "/spaces", "/roadmap": "/progress", "/installation-guide": "/get-started", "/dashboard": "/account", "/success": "/account", "/checkout": "/cart", "/products": "/shop", "/merch": "/shop", "/faberplot/:id": "/map", "/manage-plot/:id": "/account" }
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.printify.com; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'"

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  serverExternalPackages: ["redis", "stripe"],
  redirects: async () => Object.entries(old).map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: async () => [
    { source: "/(.*)", headers: Object.entries({ "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Permissions-Policy": "camera=(), microphone=(), geolocation=()", "Content-Security-Policy": csp }).map(([key, value]) => ({ key, value })) },
    { source: "/(data|fonts|img)/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    { source: "/(data|img)/(.*)", has: [{ type: "query", key: "v" }], headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }, // the number in the address changes with the files
  ],
}
