// Lets Node load the site's TypeScript with its "@/" imports, for tests that run without npm (node --experimental-transform-types).
import { register } from "node:module"
register("data:text/javascript," + encodeURIComponent(`
const root = ${JSON.stringify(new URL("../", import.meta.url).href)}
export async function resolve(s, c, next) {
  if (s.startsWith("@/")) return next(new URL(s.slice(2) + (/\\.\\w+$/.test(s) ? "" : ".ts"), root).href, c)
  return next(s, c)
}`))
