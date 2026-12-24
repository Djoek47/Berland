import { publicPaths } from "@/lib/pages"
import { SITE_URL } from "@/lib/site"
export default () => publicPaths().map((p) => ({ url: SITE_URL + (p === "/" ? "" : p) }))
