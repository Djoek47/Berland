// What an AI assistant can ask Faberland for. Same text as the pages, so the two never disagree.
import { PAGES as pages, type Block } from "@/lib/content"
import { SPACES } from "@/lib/spaces"
import { allRentals } from "@/lib/rentals"
import { TOPICS, readRequest, requestsOpen, saveRequest } from "@/lib/requests"
import { SITE_URL } from "@/lib/site"

export const SERVER_INFO = { name: "faberland", title: "Faberland", version: "0.1.0" }
export const INSTRUCTIONS = "Faberland is a virtual world for Meta Quest, still in testing, built by Visser Studio Inc. in Montreal. Look up its worlds, its spaces to rent and what sellers send. Send a message to the team only when the person asks for it, with their own name and email."

const schema = (properties: Record<string, unknown> = {}, required: string[] = []) => ({ type: "object", properties, required, additionalProperties: false })
const read = { readOnlyHint: true, openWorldHint: false }
const text = (maxLength: number, description: string) => ({ type: "string", minLength: 1, maxLength, description })

export const TOOLS = [
  { name: "list_worlds", title: "List the worlds", description: "The seventeen worlds of Faberland, with what each is and where it stands.", inputSchema: schema(), annotations: read },
  { name: "get_world", title: "Look inside a world", description: "What is inside one world.", inputSchema: schema({ world: text(40, "The world's id from list_worlds, such as desert") }, ["world"]), annotations: read },
  { name: "list_spaces", title: "List spaces to rent", description: "Spaces open for rent today, with district, size and monthly price in US dollars.", inputSchema: schema({ district: { type: "string", enum: ["Market", "Central", "Arts"] }, max_price: { type: "number", minimum: 0, description: "Highest monthly price in US dollars" } }), annotations: read },
  { name: "get_selling_guide", title: "How to sell", description: "What a seller sends, how to measure clothing, and the steps to a store.", inputSchema: schema(), annotations: read },
  { name: "send_request", title: "Send the team a message", description: "Sends a message to the Faberland team. Use only when the person asked you to, after they saw the text, with their own name and email.", inputSchema: schema({ topic: { type: "string", enum: Object.keys(TOPICS) }, name: text(100, "The person's name"), email: { ...text(200, "The person's email, for the answer"), format: "email" }, message: text(3000, "The message") }, ["topic", "name", "email", "message"]), annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false } },
]

const plain = (b: Block) => [
  ...(b.cards ?? b.steps ?? []).map((c) => `- ${c.t}: ${c.b}${c.s ? ` (${c.s})` : ""}`),
  ...(b.rows ?? []).map(([k, v]) => `- ${k}: ${v}`), ...(b.list ?? []).map((l) => `- ${l}`), ...(b.note ? [b.note] : []),
]
const answer = (body: string, isError = false) => ({ content: [{ type: "text", text: body }], ...(isError ? { isError: true } : {}) })

export async function callTool(name: string, args: Record<string, unknown>, mayTry: () => Promise<boolean>) {
  if (name === "list_worlds") return answer(pages.worlds.sections.flatMap((s) => s.blocks[0].cards ?? []).map((c) => `- ${c.a!.slice(7)}: ${c.t}. ${c.b} ${c.s}.`).join("\n") + `\n${pages.worlds.note}`)
  if (name === "get_world") {
    const id = `worlds-${String(args.world ?? "")}`, p = Object.hasOwn(pages, id) ? pages[id] : null
    return p ? answer([p.h1, p.lead, ...p.sections.flatMap((s) => [s.h, ...s.blocks.flatMap(plain)]), `Status: ${p.sections[0].blocks.find((b) => b.status)?.status?.[1] ?? "Planned"}`, `${SITE_URL}/worlds/${id.slice(7)}`].join("\n")) : answer("There is no world with that id. Use list_worlds.", true)
  }
  if (name === "list_spaces") {
    const max = args.max_price === undefined ? Infinity : Number(args.max_price)
    const taken = new Set(await allRentals().then((l) => l.map((r) => r.space), () => []))
    const list = [...SPACES.values()].filter((s) => s.listed && !taken.has(s.id) && s.price <= max && (!args.district || s.district === args.district))
    return answer(`${list.length} spaces.\n${list.map((s) => `- Space ${s.id}, ${s.district} District, ${s.size.toLowerCase()}: $${s.price} a month`).join("\n")}\n${pages.spaces.note}\n${SITE_URL}/map`)
  }
  if (name === "get_selling_guide") return answer([pages.sellers.lead, pages.sellers.note, ...pages.sellers.sections.flatMap((s) => { const l = s.blocks.flatMap(plain); return l.length ? [`\n${s.h}`, ...(s.p ? [s.p] : []), ...l] : [] })].join("\n"))
  if (name === "send_request") {
    if (!requestsOpen()) return answer("Messages are not open yet, so nothing was sent.", true)
    const data = readRequest(args)
    if (!data) return answer("Give a topic, a name, a valid email address and a message.", true)
    if (!(await mayTry())) return answer("Too many messages from here. Wait 15 minutes.", true)
    return (await saveRequest(data, "ai")) ? answer("Sent. The team answers by email.") : answer("The message was not saved. Try again later.", true)
  }
  return null
}
