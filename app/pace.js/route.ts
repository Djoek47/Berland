// Vercel's Speed Insights and Web Analytics, as one small file of our own: the pages are plain HTML and the security policy allows no inline script.
import { readFileSync } from "node:fs"
import { join } from "node:path"

export const dynamic = "force-static"

export function GET() {
  const kit = readFileSync(join(process.cwd(), "node_modules/@vercel/speed-insights/dist/index.mjs"), "utf8").replace(/^export \{[^}]*\};?$/m, "").replace(/^\/\/# sourceMappingURL.*$/m, "")
  const conf = process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG || process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG // where Vercel serves its script for this version of the site
  return new Response(`${kit}
if (!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)) {
  const beforeSend = (e) => ({ ...e, url: e.url.split(/[?#]/)[0] }) // order and payment numbers stay here
  injectSpeedInsights({ beforeSend }, ${JSON.stringify(conf ?? null)})
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }
  window.va("beforeSend", beforeSend)
  const s = document.createElement("script"); s.defer = true; s.src = "/_vercel/insights/script.js"; document.head.append(s)
}
`, { headers: { "Content-Type": "text/javascript; charset=utf-8" } })
}
