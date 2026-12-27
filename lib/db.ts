// The Faberland tables in Supabase (db/*.sql). Only this server reads or writes them, with SUPABASE_SERVICE_KEY from Vercel.
// Every call is one function in the database, so it happens whole or not at all.
function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, ""), key = process.env.SUPABASE_SERVICE_KEY
  return url?.startsWith("https://") && key ? { url, key } : null
}
export const dbOpen = () => config() !== null

/** The database said no, for a reason it can name ("not owned"). Asking again gives the same answer. */
export class Refused extends Error {}
/** No answer. The call may or may not have happened, so repeat it with the same id. */
export class Down extends Error {}

export async function rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const c = config()
  if (!c) throw new Down("not set up")
  let r: Response, data: any
  try {
    r = await fetch(`${c.url}/rest/v1/rpc/${name}`, {
      method: "POST",
      // Supabase's newer secret keys go in apikey alone. The older kind is also a token.
      headers: { apikey: c.key, "Content-Type": "application/json", ...(c.key.startsWith("sb_") ? {} : { Authorization: `Bearer ${c.key}` }) },
      body: JSON.stringify(args),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
    data = await r.json().catch(() => null)
  } catch { throw new Down(name) }
  if (r.ok) return data as T
  // P0001: our own rules. 22 and 23: a value the database can't hold. Neither gets better by asking again.
  if (/^(P0001|22\w{3}|23\w{3})$/.test(data?.code ?? "")) throw new Refused(String(data.message))
  console.error("Database:", name, r.status, data?.code ?? "")
  throw new Down(name)
}
