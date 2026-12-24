import { SITE_URL } from "@/lib/site"
export default () => ({ rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/inbox", "/account", "/testers"] }, sitemap: `${SITE_URL}/sitemap.xml` })
