// Keeps the desk in the site's own Redis. Same two functions as fileState in lib/live/desk.mjs.
import { redis } from "@/lib/redis"

const KEY = "faberland:live:desk"
// One step inside Redis: written only when nobody else wrote since it was read.
export const WRITE = `local r=redis.call('HGET',KEYS[1],'rev') or '0'; if r~=ARGV[1] then return 0 end; redis.call('HSET',KEYS[1],'rev',ARGV[2],'value',ARGV[3]); return 1`

export function redisState(empty: unknown) {
  return {
    async read() {
      const r = await (await redis()).hGetAll(KEY)
      return r.value ? { rev: Number(r.rev), value: JSON.parse(r.value) } : { rev: 0, value: structuredClone(empty) }
    },
    async write(rev: number, value: unknown): Promise<boolean> {
      return Number(await (await redis()).eval(WRITE, { keys: [KEY], arguments: [String(rev), String(rev + 1), JSON.stringify(value)] })) === 1
    },
  }
}
