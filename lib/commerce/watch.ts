// Watches FaberlandCheckout for crypto purchases and finishes the off-chain part (Printify).
// Run it as a small always-on worker, or as a Vercel cron every minute that calls `pollOnce`.
import type { ChainPort } from "./chain";
import type { Commerce } from "./service";

export async function pollOnce(chain: ChainPort, commerce: Commerce, fromBlock: bigint): Promise<bigint> {
  const { purchases, toBlock } = await chain.purchasesSince(fromBlock);
  for (const p of purchases) await commerce.onPurchase(p);
  return toBlock + BigInt(1);
}

