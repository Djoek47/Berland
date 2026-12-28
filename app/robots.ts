import { SITE_URL } from "@/lib/site"
export default () => ({ rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/inbox", "/adverts", "/account", "/testers", "/cart", "/order"] }, sitemap: `${SITE_URL}/sitemap.xml` })
