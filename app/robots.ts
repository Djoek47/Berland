import { SITE_URL } from "@/lib/site"
// Pages kept out of search results say so themselves (noindex), and a search engine can only read that if it may open them.
export default () => ({ rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` })
