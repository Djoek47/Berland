import { MemoryCartStore, type CartStore } from "./cart";
import { MemoryOrderStore, type OrderStore } from "./orders";
import { MemoryKv, type Kv } from "./pass";
import { RedisCartStore } from "./redisCart";
import { RedisKv, RedisOrderStore, redisClient } from "./redisStores";

// Where orders, carts and sign-in codes live: Redis on the site, memory for local development.

type Stores = { orders: OrderStore; kv: Kv; carts: CartStore };

// Kept on globalThis so every route shares the same memory stores under `next dev`.
const g = globalThis as unknown as { faberlandStores?: Promise<Stores> };

export function getStores(): Promise<Stores> {
  g.faberlandStores ??= (async () => {
    if (process.env.REDIS_URL) {
      const r = await redisClient(process.env.REDIS_URL);
      return { orders: new RedisOrderStore(r), kv: new RedisKv(r), carts: new RedisCartStore(r) };
    }
    if (process.env.NODE_ENV === "production") throw new Error("REDIS_URL is required in production");
    return { orders: new MemoryOrderStore(), kv: new MemoryKv(), carts: new MemoryCartStore() };
  })().catch((e) => {
    g.faberlandStores = undefined; // try again on the next request
    throw e;
  });
  return g.faberlandStores;
}
