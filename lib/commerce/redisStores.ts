import type { Order, OrderStatus, OrderStore } from "./orders";
import type { Kv } from "./pass";

// Orders and sign-in codes in Redis (the shop already uses REDIS_URL), so they survive restarts
// and work across Vercel's serverless instances. Status changes are atomic (Lua), so a payment
// notice delivered twice can't fulfil twice.

type RedisClient = {
  get(k: string): Promise<string | null>;
  set(k: string, v: string, o?: Record<string, unknown>): Promise<unknown>;
  del(k: string): Promise<unknown>;
  eval(script: string, o: { keys: string[]; arguments: string[] }): Promise<unknown>;
};

let client: RedisClient | undefined;
export async function redisClient(url: string): Promise<RedisClient> {
  if (!client) {
    const { createClient } = await import("redis");
    const c = createClient({ url });
    c.on("error", (e: unknown) => console.error("commerce redis error", e));
    await c.connect();
    client = c as unknown as RedisClient;
  }
  return client;
}

const K = (id: string) => `faberland:order:${id}`;
const PF = (pid: string) => `faberland:order:printify:${pid}`;

// KEYS[1] order key; ARGV[1] allowed statuses (comma list); ARGV[2] new status; ARGV[3] patch JSON; ARGV[4] now
const TRANSITION = `
local raw = redis.call('GET', KEYS[1])
if not raw then return 0 end
local o = cjson.decode(raw)
local ok = false
for s in string.gmatch(ARGV[1], '([^,]+)') do if o.status == s then ok = true end end
if not ok then return 0 end
local patch = cjson.decode(ARGV[3])
for k, v in pairs(patch) do o[k] = v end
o.status = ARGV[2]
o.updatedAt = ARGV[4]
redis.call('SET', KEYS[1], cjson.encode(o))
return 1`;

export class RedisOrderStore implements OrderStore {
  constructor(private r: RedisClient) {}
  async create(o: Order) {
    const ok = await this.r.set(K(o.id), JSON.stringify(o), { NX: true });
    if (ok !== "OK") throw new Error(`Order ${o.id} exists`);
  }
  async get(id: string) {
    const raw = await this.r.get(K(id));
    return raw ? (JSON.parse(raw) as Order) : undefined;
  }
  async findByPrintifyId(pid: string) {
    const id = await this.r.get(PF(pid));
    return id ? this.get(id) : undefined;
  }
  async transition(id: string, from: OrderStatus[], to: OrderStatus, patch: Partial<Order> = {}) {
    const res = await this.r.eval(TRANSITION, {
      keys: [K(id)],
      arguments: [from.join(","), to, JSON.stringify(patch), new Date().toISOString()],
    });
    if (res === 1 && patch.printifyOrderId) await this.r.set(PF(patch.printifyOrderId), id);
    return res === 1;
  }
  async update(id: string, patch: Partial<Order>) {
    const o = await this.get(id);
    if (!o) return;
    await this.r.set(K(id), JSON.stringify({ ...o, ...patch, updatedAt: new Date().toISOString() }));
    if (patch.printifyOrderId) await this.r.set(PF(patch.printifyOrderId), id);
  }
}

export class RedisKv implements Kv {
  constructor(private r: RedisClient) {}
  async get(k: string) {
    return (await this.r.get(`faberland:kv:${k}`)) ?? undefined;
  }
  async set(k: string, v: string, ttl: number) {
    await this.r.set(`faberland:kv:${k}`, v, { EX: ttl });
  }
  async del(k: string) {
    await this.r.del(`faberland:kv:${k}`);
  }
}
