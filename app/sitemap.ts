import { idOf } from "@/lib/content"
import { publicPaths } from "@/lib/pages"
import { picturesOf } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"
export default () => publicPaths().map((p) => ({ url: SITE_URL + p, images: picturesOf(idOf(p)) }))
