import {
  createPublicClient, createWalletClient, http, parseAbi, type Chain, type Hex, defineChain,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { baseSepolia, hardhat } from "viem/chains";
import QUOTE from "./quote-eip712.json";
import type { Config } from "./config";

export const Action = QUOTE.actions as { None: 0; MintItem: 1; RentPlace: 2; Merch: 3 };

export interface QuoteMessage {
  orderId: Hex;
  buyer: `0x${string}`;
  payToken: `0x${string}`;
  amount: bigint;
  action: number;
  targetId: bigint;
  quantity: bigint;
  deadline: bigint;
}

export interface Purchase {
  orderId: Hex;
  buyer: `0x${string}`;
  action: number;
  targetId: bigint;
  quantity: bigint;
  payToken: `0x${string}`;
  amount: bigint;
  txHash: Hex;
  blockNumber: bigint;
}

/** Everything the service needs from the chain. Tests replace it with a fake. */
export interface ChainPort {
  serviceAddress: `0x${string}`;
  signQuote(q: QuoteMessage): Promise<Hex>;
  mintItem(to: `0x${string}`, itemId: bigint, amount: bigint): Promise<Hex>;
  rent(placeId: bigint, user: `0x${string}`, seconds: bigint): Promise<Hex>;
  hasAccess(placeId: bigint, wallet: `0x${string}`): Promise<{ allowed: boolean; reason: number }>;
  purchasesSince(fromBlock: bigint): Promise<{ purchases: Purchase[]; toBlock: bigint }>;
}

const ITEMS_ABI = parseAbi(["function mint(address to, uint256 id, uint256 amount)"]);
const PLACES_ABI = parseAbi([
  "function setUser(uint256 placeId, address user, uint64 expires)",
  "function userOf(uint256 placeId) view returns (address)",
  "function userExpires(uint256 placeId) view returns (uint256)",
]);
const ACCESS_ABI = parseAbi(["function accessReason(uint256 placeId, address wallet) view returns (uint8)"]);
const CHECKOUT_EVENTS = parseAbi([
  "event Purchased(bytes32 indexed orderId, address indexed buyer, uint8 action, uint256 targetId, uint256 quantity, address payToken, uint256 amount)",
]);

function chainFor(cfg: Config): Chain {
  if (cfg.chainId === 84532) return baseSepolia;
  if (cfg.chainId === 31337) return hardhat;
  return defineChain({ id: cfg.chainId, name: `chain-${cfg.chainId}`, nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 }, rpcUrls: { default: { http: [cfg.rpcUrl] } } });
}

export function viemChain(cfg: Config): ChainPort {
  const chain = chainFor(cfg);
  const account = privateKeyToAccount(cfg.servicePrivateKey);
  const pub = createPublicClient({ chain, transport: http(cfg.rpcUrl) });
  const wallet = createWalletClient({ chain, account, transport: http(cfg.rpcUrl) });
  const c = cfg.contracts;

  const send = async (req: Parameters<typeof wallet.writeContract>[0]) => {
    const hash = await wallet.writeContract(req);
    const receipt = await pub.waitForTransactionReceipt({ hash });
    if (receipt.status !== "success") throw new Error(`Transaction ${hash} reverted`);
    return hash;
  };

  return {
    serviceAddress: account.address,
    signQuote: (q) =>
      account.signTypedData({
        domain: { ...QUOTE.domain, chainId: cfg.chainId, verifyingContract: c.checkout },
        types: QUOTE.types,
        primaryType: "Quote",
        message: { ...q } as Record<string, unknown>,
      }),
    mintItem: (to, itemId, amount) =>
      send({ address: c.items, abi: ITEMS_ABI, functionName: "mint", args: [to, itemId, amount], chain, account }),
    rent: async (placeId, user, seconds) => {
      const now = BigInt(Math.floor(Date.now() / 1000));
      let start = now;
      const cur = await pub.readContract({ address: c.places, abi: PLACES_ABI, functionName: "userOf", args: [placeId] });
      if (cur.toLowerCase() === user.toLowerCase()) {
        const exp = await pub.readContract({ address: c.places, abi: PLACES_ABI, functionName: "userExpires", args: [placeId] });
        if (exp > start) start = exp;
      }
      return send({ address: c.places, abi: PLACES_ABI, functionName: "setUser", args: [placeId, user, start + seconds], chain, account });
    },
    hasAccess: async (placeId, w) => {
      const reason = await pub.readContract({ address: c.access, abi: ACCESS_ABI, functionName: "accessReason", args: [placeId, w] });
      return { allowed: reason >= 1 && reason <= 5, reason };
    },
    purchasesSince: async (fromBlock) => {
      const latest = await pub.getBlockNumber();
      const toBlock = latest - BigInt(2) > fromBlock ? latest - BigInt(2) : fromBlock; // small reorg margin
      if (toBlock < fromBlock) return { purchases: [], toBlock: fromBlock };
      const logs = await pub.getLogs({ address: c.checkout, event: CHECKOUT_EVENTS[0], fromBlock, toBlock });
      return {
        toBlock,
        purchases: logs.map((l) => ({
          orderId: l.args.orderId!, buyer: l.args.buyer!, action: l.args.action!, targetId: l.args.targetId!,
          quantity: l.args.quantity!, payToken: l.args.payToken!, amount: l.args.amount!,
          txHash: l.transactionHash!, blockNumber: l.blockNumber!,
        })),
      };
    },
  };
}
