import { CART_TTL_SECONDS, MAX_LINES, MAX_PER_LINE, lineField, parseField, type CartCheckout, type CartStore } from "./cart";
import type { redisClient } from "./redisStores";

type RedisClient = Awaited<ReturnType<typeof redisClient>>;

const CART = (w: string) => `faberland:cart:${w}`;
const CHECKOUT = (id: string) => `faberland:cartcheckout:${id}`;
const SETTLED = (id: string) => `faberland:cartsettled:${id}`;
const ORDERS = (w: string) => `faberland:cartorders:${w}`;

// KEYS[1] cart hash; ARGV: field, mode, amount, max per line, max lines, ttl
const CHANGE = `
local cur = tonumber(redis.call('HGET', KEYS[1], ARGV[1]) or '0')
local n = tonumber(ARGV[3])
if ARGV[2] == 'add' then n = cur + n end
if n > tonumber(ARGV[4]) then n = tonumber(ARGV[4]) end
if n <= 0 then redis.call('HDEL', KEYS[1], ARGV[1]) return 1 end
if cur == 0 and redis.call('HLEN', KEYS[1]) >= tonumber(ARGV[5]) then return 0 end
redis.call('HSET', KEYS[1], ARGV[1], n)
redis.call('EXPIRE', KEYS[1], ARGV[6])
return 1`;

const PUSH = `
for i = 1, #ARGV do redis.call('LPUSH', KEYS[1], ARGV[i]) end
redis.call('LTRIM', KEYS[1], 0, 19)
return 1`;

export class RedisCartStore implements CartStore {
  constructor(private r: RedisClient) {}
  async lines(wallet: string) {
    const flat = (await this.r.eval("return redis.call('HGETALL', KEYS[1])", { keys: [CART(wallet)], arguments: [] })) as string[];
    const out = [];
    for (let i = 0; i < flat.length; i += 2) out.push(parseField(flat[i], Number(flat[i + 1])));
    return out;
  }
  async change(wallet: string, sku: string, variant: string | undefined, mode: "add" | "set", amount: number, max = MAX_PER_LINE) {
    const res = await this.r.eval(CHANGE, {
      keys: [CART(wallet)],
      arguments: [lineField(sku, variant), mode, String(amount), String(max), String(MAX_LINES), String(CART_TTL_SECONDS)],
    });
    return res === 1;
  }
  async clear(wallet: string) {
    await this.r.del(CART(wallet));
  }
  async saveCheckout(c: CartCheckout) {
    // Kept as long as Stripe could still report on the session.
    await this.r.set(CHECKOUT(c.id), JSON.stringify(c), { EX: CART_TTL_SECONDS });
  }
  async getCheckout(id: string) {
    const raw = await this.r.get(CHECKOUT(id));
    return raw ? (JSON.parse(raw) as CartCheckout) : undefined;
  }
  async markSettled(id: string) {
    return (await this.r.set(SETTLED(id), "1", { NX: true, EX: CART_TTL_SECONDS })) === "OK";
  }
  async addOrders(wallet: string, ids: string[]) {
    await this.r.eval(PUSH, { keys: [ORDERS(wallet)], arguments: ids });
  }
  async recentOrders(wallet: string) {
    return (await this.r.eval("return redis.call('LRANGE', KEYS[1], 0, 19)", { keys: [ORDERS(wallet)], arguments: [] })) as string[];
  }
}
