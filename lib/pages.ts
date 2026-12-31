import { readFileSync } from "node:fs"
import { join } from "node:path"
import { PAGES, PICS, idOf, pathOf, titleOf, type Page } from "@/lib/content"
import { aboutOf, factsOf, shareOf } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

const HOME = "Faberland is a virtual world with places to explore and stores you can walk into, made for Meta Quest."
const HIDDEN = new Set(["account", "testers", "cart", "order", "login", "signup"]) // open to visitors, kept out of search results
const esc = (s: string) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)
const ACCOUNT: Page = { title: "My account", h1: "My account", lead: "Log in to see your spaces and your details.", note: "", sections: [] }
const pageOf = (id: string) => (id === "account" ? ACCOUNT : PAGES[id])
const link = (label: string, id: string) => `<a href="${pathOf(id)}">${esc(label)}</a>`

export const pagePaths = (): string[] => ["home", ...Object.keys(PAGES)].map(pathOf)
export const publicPaths = () => pagePaths().filter((p) => !HIDDEN.has(idOf(p)))

/** The page's words without the 3D: for search engines, and what shows for the moment before the city loads. */
function words(id: string) {
  const p = pageOf(id === "home" ? "worlds" : id), out: string[] = []
  out.push(id === "home" ? `<h1 class="boot">A city you walk into.</h1><p class="boot">${HOME}</p>` : `<h1 class="boot">${esc(p.h1)}</h1><p class="boot">${esc(p.lead)}</p>`)
  out.push('<div class="words">')
  if (p.note) out.push(`<p>${esc(p.note)}</p>`)
  for (const s of p.sections) {
    out.push(`<h2>${esc(s.h)}</h2>`, s.p ? `<p>${esc(s.p)}</p>` : "")
    for (const b of s.blocks) {
      for (const c of b.cards ?? b.steps ?? []) out.push(`<h3>${c.a ? link(c.t, c.a) : esc(c.t)}</h3><p>${esc(c.b)}${c.s ? ` ${esc(c.s)}.` : ""}</p>`)
      for (const [k, v] of b.rows ?? []) out.push(`<h3>${esc(k)}</h3><p>${esc(v)}</p>`)
      if (b.list) out.push(`<ul>${b.list.map((l: string) => `<li>${esc(l)}</li>`).join("")}</ul>`)
      if (b.code) out.push(`<pre>${esc(b.code)}</pre>`)
      for (const t of [b.note, b.p]) if (t) out.push(`<p>${esc(t)}</p>`)
    }
  }
  const pics = id.startsWith("worlds-") ? PICS[id.slice(7)] ?? [] : []
  if (pics.length) out.push(`<h2>Pictures</h2><ul>${pics.map(([file, says]) => `<li><a href="/img/${id.slice(7)}/${file}.webp">${esc(says)}</a></li>`).join("")}</ul>`)
  out.push(`<p>${["home", ...Object.keys(PAGES)].filter((k) => !k.startsWith("worlds-") && !HIDDEN.has(k)).map((k) => link(k === "home" ? "Home" : PAGES[k].title, k)).join(" ")}</p></div>`)
  return out.join("")
}

export function pageHtml(path: string): string {
  const id = idOf(path), title = esc(titleOf(id)), about = esc(aboutOf(id)), url = SITE_URL + path, pic = shareOf(id)
  const head = `<title>${title}</title>
<meta name="description" content="${about}">
${HIDDEN.has(id) ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="max-image-preview:large">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="Faberland"><meta property="og:title" content="${title}"><meta property="og:description" content="${about}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${pic.url}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(pic.alt)}"><meta name="twitter:card" content="summary_large_image">
${factsOf(id)}`
  return readFileSync(join(process.cwd(), "lib/shell.html"), "utf8")
    .replace('<html lang="en">', '<html lang="en" data-live>')
    .replace(/<title>.*?<\/title>\s*<meta name="claude:search"[^>]*>/s, () => head)
    .replace(/(<main id="content"[^>]*>).*?(<\/main>)/s, (_, a, b) => a + words(id) + b)
    .replace(/<noscript>.*?<\/noscript>/s, "<noscript><style>#load,#intro{display:none}.words{position:static!important;width:auto!important;height:auto!important;clip-path:none!important;padding:24px 5vw 80px}</style></noscript>")
    .replace(/(href|src)="(img|css|fonts|js|b|data)\//g, '$1="/$2/')
    .replace(/href="#([\w-]+)"/g, (m, to) => (to === "content" ? m : `href="${pathOf(to)}"`))
    .replace("</body>", '<script type="module" src="/pace.js"></script></body>')
}
