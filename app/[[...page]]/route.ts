// Every page of the site, made once when the site is built: lib/shell.html plus that page's own words from content.js.
import { pageHtml, pagePaths } from "@/lib/pages"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () => pagePaths().map((p) => ({ page: p.split("/").filter(Boolean) }))

export async function GET(_: Request, { params }: { params: Promise<{ page?: string[] }> }) {
  return new Response(pageHtml("/" + ((await params).page ?? []).join("/")), { headers: { "Content-Type": "text/html; charset=utf-8" } })
}
