// Stand-ins for Supabase, Stripe and Printify, loaded before the site in tests: nothing leaves this computer.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs"
const real = globalThis.fetch, file = process.env.FAKE_STATE, state = () => { try { return JSON.parse(readFileSync(file, "utf8")) } catch { return { users: {}, sessions: {}, mails: [], pfy: { orders: {}, hooks: [], log: [] } } } }, save = (s) => writeFileSync(file, JSON.stringify(s))
const J = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } })
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url ?? input), s = state()
  if (url.host === "supabase.test") {
    const path = url.pathname.replace("/auth/v1", ""), b = init.body ? JSON.parse(init.body) : {}, token = String(new Headers(init.headers).get("authorization")).slice(7)
    const tokens = (u) => ({ access_token: `access-${u.id}-${Date.now()}`, refresh_token: `refresh-${u.id}`, expires_in: 3600, user: u })
    if (path === "/otp") { if (!s.users[b.email] && !b.create_user) return J({ code: "otp_disabled" }, 422); s.users[b.email] ??= { id: `u${Object.keys(s.users).length + 1}`, email: b.email, user_metadata: b.data ?? {} }; s.mails.push({ to: b.email, code: "123456" }); save(s); return J({}) }
    if (path === "/verify") { const ok = b.token === "123456" && s.users[b.email] && b.type === "email"; if (ok) { s.users[b.email].email_confirmed_at ??= "2026-12-27T00:00:00Z"; save(s) } return ok ? J(tokens(s.users[b.email])) : J({ code: "otp_expired" }, 403) }
    const by = (t) => Object.values(s.users).find((u) => u.id === t.split("-")[1])
    if (path === "/user") return token.startsWith("access-") && !s.old?.includes(token) ? J(by(token)) : J({}, 401)
    if (path === "/token") return b.refresh_token?.startsWith("refresh-") ? J(tokens(by(b.refresh_token))) : J({}, 400)
    if (path === "/logout") return new Response(null, { status: 204 })
  }
  if (url.host === "api.stripe.com") {
    const sent = Object.fromEntries(new URLSearchParams(init.body ?? "")), id = url.pathname.split("/").pop()
    if (init.method === "POST") {
      const n = Object.keys(s.sessions).length + 1, lines = Object.keys(sent).filter((k) => /\[unit_amount\]$/.test(k)).reduce((t, k) => t + Number(sent[k]) * Number(sent[k.replace("[price_data][unit_amount]", "[quantity]")]), 0) + Number(sent["shipping_options[0][shipping_rate_data][fixed_amount][amount]"] ?? 0), c = { id: `cs_test_${n}`, payment_intent: `pi_${n}`, livemode: String(new Headers(init.headers).get("authorization")).includes("_live_"), currency: "usd", object: "checkout.session", payment_status: "unpaid", url: `https://checkout.stripe.test/${n}`, customer_email: sent.customer_email, amount_total: lines, metadata: { site: sent["metadata[site]"], kind: sent["metadata[kind]"], order: sent["metadata[order]"], space: sent["metadata[space]"], term: sent["metadata[term]"], owner: sent["metadata[owner]"] }, sent }
      s.sessions[c.id] = c; save(s); return J(c)
    }
    if (url.searchParams.get("payment_intent")) return J({ object: "list", data: Object.values(s.sessions).filter((x) => x.payment_intent === url.searchParams.get("payment_intent")) })
    return s.sessions[id] ? J(s.sessions[id]) : J({ error: { message: "No such session" } }, 404)
  }
  if (url.host === "api.printify.com") {
    if (new Headers(init.headers).get("authorization") !== "Bearer pfy-token") return J({}, 401)
    const path = url.pathname.replace("/v1", ""), p = s.pfy, body = init.body ? JSON.parse(init.body) : null
    if (p.down) return J({ message: "down" }, 503)
    if (init.method === "POST") { p.log.push([path, body]); save(s) }
    const img = (n, ids, d) => ({ src: `https://images.printify.com/mock/${n}.png`, variant_ids: ids, is_default: d, position: "front" })
    const all = [["a", "Test tee <b>", 5, 2500, 1100], ["b", "Test hoodie", 77, 4500, 2300], ["c", "Draft nobody should see", 5, 2000, 900]].map(([k, title, blueprint, price, cost]) => ({
      id: k.repeat(24), title, description: "<p>Soft &amp; warm.</p><script>alert(1)</script><ul><li>Cotton</li></ul>", blueprint_id: blueprint, print_provider_id: 29,
      options: [{ name: "Colors", type: "color", values: [{ id: 1, title: "Black", colors: ["#111111"] }, { id: 2, title: "White", colors: ["#ffffff"] }] }, { name: "Sizes", type: "size", values: [{ id: 11, title: "M" }, { id: 12, title: "L" }] }],
      variants: [[101, "Black / M", [1, 11]], [102, "Black / L", [1, 12]], [103, "White / M", [2, 11]], [104, "White / L", [2, 12]]].map(([id, t, options]) => ({ id, title: t, options, price: (p.price ?? price) + (id % 2 ? 0 : 200), cost, is_enabled: id !== 104, is_available: true, is_default: id === 101 })),
      images: [img(k + 1, [101, 102], true), img(k + 2, [103, 104], false), { src: "https://evil.example/x.png", variant_ids: [101] }] }))
    if (/\/shops\/77\/products\.json$/.test(path)) return J({ data: all, last_page: 1 })
    const one = path.match(/^\/shops\/77\/products\/(\w+)\.json$/); if (one) { const x = all.find((q) => q.id === one[1]); return x ? J(x) : J({}, 404) }
    if (/publishing_succeeded/.test(path)) return J({})
    if (/^\/catalog\/blueprints\/\d+\/print_providers\/29\/shipping\.json$/.test(path)) { const h = /\/77\//.test(path); return J({ profiles: [["US"], ["CA"], ["REST_OF_THE_WORLD"]].map((countries, i) => ({ variant_ids: [101, 102, 103, 104], first_item: { cost: (h ? 850 : 475) + i * 100 }, additional_items: { cost: (h ? 210 : 240) + i * 10 }, countries })) }) }
    if (/\/webhooks\.json$/.test(path)) { if (body) { p.hooks.push(body); save(s) } return J(body ?? p.hooks) }
    if (/\/orders\.json$/.test(path)) {
      if (!body) return J({ data: Object.values(p.orders), last_page: 1 })
      const id = "pfy" + (Object.keys(p.orders).length + 1); p.orders[id] = { id, status: "on-hold", metadata: { shop_order_id: body.external_id }, total_price: 2300, total_shipping: 850, shipments: [], body }; const lose = p.lose; delete p.lose; save(s)
      return lose ? J({}, 504) : J({ id })
    }
    const o = path.match(/\/orders\/(\w+)(\/send_to_production)?\.json$/); if (o && p.orders[o[1]]) { if (o[2]) { p.orders[o[1]].status = "sending-to-production"; save(s) } return J(p.orders[o[1]]) }
    return J({}, 404)
  }
  if (!["127.0.0.1", "localhost"].includes(url.hostname)) { appendFileSync(file + ".leaks", url.href + "\n"); throw new Error("blocked in tests: " + url.host) }
  return real(input, init)
}
