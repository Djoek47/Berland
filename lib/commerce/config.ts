// All configuration comes from environment variables. Test mode only: live Stripe keys and
// mainnet chains are refused on purpose until Faberland decides to launch.
export interface Config {
  publicBaseUrl: string; // e.g. https://faberland-shop.vercel.app
  chainId: number; // 84532 Base Sepolia, 31337 local
  rpcUrl: string;
  contracts: {
    places: `0x${string}`;
    items: `0x${string}`;
    access: `0x${string}`;
    checkout: `0x${string}`;
    usdc: `0x${string}`;
  };
  servicePrivateKey: `0x${string}`; // testnet wallet: MINTER/RENTAL/QUOTE_SIGNER roles
  stripeSecretKey: string;
  stripeWebhookSecret: string;
  printifyToken: string;
  printifyShopId: string;
  printifyWebhookSecret: string;
  printifySendToProduction: boolean; // false while testing: orders stay in Printify for approval
  passSecret: string; // HMAC key for player passes (shared with nobody; Unreal asks us to verify)
  gameServerApiKey: string; // the Unreal dedicated server sends this when it verifies a pass
}

const TEST_CHAINS = new Set([84532, 31337, 11155111, 80002]);

function req(env: Record<string, string | undefined>, key: string): string {
  const v = env[key];
  if (!v) throw new Error(`Missing environment variable ${key}`);
  return v;
}

export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const chainId = Number(env.CHAIN_ID ?? 84532);
  if (!TEST_CHAINS.has(chainId)) throw new Error(`Chain ${chainId} is not a test network; refusing to start.`);
  const stripeSecretKey = req(env, "STRIPE_SECRET_KEY");
  if (!stripeSecretKey.startsWith("sk_test_")) throw new Error("Only Stripe test keys (sk_test_) are allowed.");
  return {
    publicBaseUrl: req(env, "PUBLIC_BASE_URL").replace(/\/$/, ""),
    chainId,
    rpcUrl: env.RPC_URL ?? "https://sepolia.base.org",
    contracts: {
      places: req(env, "PLACES_ADDRESS") as `0x${string}`,
      items: req(env, "ITEMS_ADDRESS") as `0x${string}`,
      access: req(env, "ACCESS_ADDRESS") as `0x${string}`,
      checkout: req(env, "CHECKOUT_ADDRESS") as `0x${string}`,
      usdc: req(env, "USDC_ADDRESS") as `0x${string}`,
    },
    servicePrivateKey: req(env, "SERVICE_PRIVATE_KEY") as `0x${string}`,
    stripeSecretKey,
    stripeWebhookSecret: req(env, "STRIPE_SHOP_WEBHOOK_SECRET"), // separate from the plot rentals webhook
    printifyToken: req(env, "PRINTIFY_API_TOKEN"),
    printifyShopId: req(env, "PRINTIFY_SHOP_ID"),
    printifyWebhookSecret: req(env, "PRINTIFY_WEBHOOK_SECRET"),
    printifySendToProduction: env.PRINTIFY_SEND_TO_PRODUCTION === "true",
    passSecret: req(env, "PASS_SECRET"),
    gameServerApiKey: req(env, "GAME_SERVER_API_KEY"),
  };
}
