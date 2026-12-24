// The AI connection (MCP). Answers current clients (2026-07-28, no session) and earlier ones (initialize).
import { sameSite, takeTry, visitor } from "@/lib/http"
import { INSTRUCTIONS, SERVER_INFO, TOOLS, callTool } from "@/lib/mcp"

const CURRENT = "2026-07-28", EARLIER = ["2025-11-25", "2025-06-18", "2025-03-26"]
const send = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } })
const error = (id: unknown, code: number, message: string, status = 200, data?: unknown) => send({ jsonrpc: "2.0", id: id ?? null, error: { code, message, data } }, status)
const no = () => new Response(null, { status: 405, headers: { Allow: "POST" } })
export const GET = no
export const DELETE = no

export async function POST(request: Request) {
  if (!sameSite(request)) return new Response(null, { status: 403 })
  const text = await request.text()
  if (text.length > 20_000) return error(null, -32600, "Request too large", 413)
  let message: any
  try { message = JSON.parse(text) } catch { return error(null, -32700, "Parse error", 400) }
  if (!message || Array.isArray(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string") return error(null, -32600, "Invalid request", 400)
  const { id, method } = message, params = message.params ?? {}, version = params._meta?.["io.modelcontextprotocol/protocolVersion"], current = version !== undefined
  if (id === undefined) return new Response(null, { status: 202 })
  if (current) {
    const h = (n: string) => request.headers.get(n)
    if (h("mcp-protocol-version") !== version || h("mcp-method") !== method || (method === "tools/call" && h("mcp-name") !== params.name)) return error(id, -32020, "Header mismatch", 400)
    if (version !== CURRENT) return error(id, -32022, "Unsupported protocol version", 400, { supported: [CURRENT], requested: version })
  }
  const ok = (result: Record<string, unknown>) => send({ jsonrpc: "2.0", id, result: current ? { resultType: "complete", ...result, _meta: { "io.modelcontextprotocol/serverInfo": SERVER_INFO } } : result })
  const cache = current ? { ttlMs: 3_600_000, cacheScope: "public" } : {}, capabilities = { tools: {} }
  if (current && method === "server/discover") return ok({ supportedVersions: [CURRENT], capabilities, instructions: INSTRUCTIONS, ...cache })
  if (!current && method === "initialize") return ok({ protocolVersion: EARLIER.includes(params.protocolVersion) ? params.protocolVersion : EARLIER[0], capabilities, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS })
  if (!current && method === "ping") return ok({})
  if (method === "tools/list") return ok({ tools: TOOLS, ...cache })
  if (method === "tools/call") {
    const result = await callTool(String(params.name ?? ""), params.arguments ?? {}, () => takeTry("ai", visitor(request)))
    return result ? ok(result) : error(id, -32602, "Unknown tool")
  }
  return error(id, -32601, "Method not found", current ? 404 : 200)
}
