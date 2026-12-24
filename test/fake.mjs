// Stand-ins for Supabase and Stripe, loaded before the site in tests: nothing leaves this computer.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs"
const real = globalThis.fetch, file = process.env.FAKE_STATE, state = () => { try { return JSON.parse(readFileSync(file, "utf8")) } catch { return { users: {}, sessions: {}, mails: [] } } }, save = (s) => writeFileSync(file, JSON.stringify(s))
const J = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } })
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url ?? input), s = state()
  if (url.host === "supabase.test") {
    const path = url.pathname.replace("/auth/v1", ""), b = init.body ? JSON.parse(init.body) : {}, token = String(new Headers(init.headers).get("authorization")).slice(7)
    const tokens = (u) => ({ access_token: `access-${u.id}-${Date.now()}`, refresh_token: `refresh-${u.id}`, expires_in: 3600, user: u })
    if (path === "/otp") { if (!s.users[b.email] && !b.create_user) return J({ code: "otp_disabled" }, 422); s.users[b.email] ??= { id: `u${Object.keys(s.users).length + 1}`, email: b.email, user_metadata: b.data ?? {} }; s.mails.push({ to: b.email, code: "123456" }); save(s); return J({}) }
    if (path === "/verify") return b.token === "123456" && s.users[b.email] && b.type === "email" ? J(tokens(s.users[b.email])) : J({ code: "otp_expired" }, 403)
    const by = (t) => Object.values(s.users).find((u) => u.id === t.split("-")[1])
    if (path === "/user") return token.startsWith("access-") && !s.old?.includes(token) ? J(by(token)) : J({}, 401)
    if (path === "/token") return b.refresh_token?.startsWith("refresh-") ? J(tokens(by(b.refresh_token))) : J({}, 400)
    if (path === "/logout") return new Response(null, { status: 204 })
  }
  if (url.host === "api.stripe.com") {
    const sent = Object.fromEntries(new URLSearchParams(init.body ?? "")), id = url.pathname.split("/").pop()
    if (init.method === "POST") {
      const n = Object.keys(s.sessions).length + 1, c = { id: `cs_test_${n}`, object: "checkout.session", payment_status: "unpaid", url: `https://checkout.stripe.test/${n}`, customer_email: sent.customer_email, amount_total: Number(sent["line_items[0][price_data][unit_amount]"]), metadata: { site: sent["metadata[site]"], space: sent["metadata[space]"], term: sent["metadata[term]"], owner: sent["metadata[owner]"] }, sent }
      s.sessions[c.id] = c; save(s); return J(c)
    }
    return s.sessions[id] ? J(s.sessions[id]) : J({ error: { message: "No such session" } }, 404)
  }
  if (!["127.0.0.1", "localhost"].includes(url.hostname)) { appendFileSync(file + ".leaks", url.href + "\n"); throw new Error("blocked in tests: " + url.host) }
  return real(input, init)
}
