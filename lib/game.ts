// What the owner's own game server may do, with GAME_SERVER_API_KEY. Never put that key in the game or on a tester's computer.
import { createHash, timingSafeEqual } from "node:crypto"

const digest = (v: string) => createHash("sha256").update(v).digest()

/** False unless the key is set, long enough and right. */
export function isGameServer(request: Request): boolean {
  const key = process.env.GAME_SERVER_API_KEY ?? ""
  return key.length >= 32 && timingSafeEqual(digest(request.headers.get("x-game-server-key") ?? ""), digest(key))
}

/** The only things the game may give or take: the list in GAME_REWARD_SKUS. Without it, none. */
export const isReward = (sku: string) => (process.env.GAME_REWARD_SKUS ?? "").split(",").map((s) => s.trim()).filter(Boolean).includes(sku)
