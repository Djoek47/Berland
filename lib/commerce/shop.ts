import Stripe from "stripe";
import { viemChain } from "./chain";
import { loadCatalog } from "./catalogSource";
import { loadConfig } from "./config";
import { makeHandlers, type Handlers } from "./handlers";
import { Identity } from "./pass";
import { printifyClient } from "./printify";
import { getStores } from "./stores";
import { Commerce } from "./service";
import { stripeAdapter } from "./stripeAdapter";

// One shop instance per server instance.

let built: { catalogKey: unknown; value: { commerce: Commerce; handlers: Handlers; identity: Identity; chain: ReturnType<typeof viemChain> } } | undefined;

export async function getShop() {
  const cfg = loadConfig();
  const { orders, kv, carts } = await getStores();
  const catalog = await loadCatalog();
  if (built && built.catalogKey === catalog) return built.value;

  const chain = viemChain(cfg);
  const { port: stripePort, client: stripe } = stripeAdapter(cfg.stripeSecretKey);
  const commerce = new Commerce({
    catalog, orders, carts, chain,
    printify: printifyClient(cfg.printifyToken, cfg.printifyShopId),
    stripe: stripePort, usdcAddress: cfg.contracts.usdc, publicBaseUrl: cfg.publicBaseUrl,
    printifySendToProduction: cfg.printifySendToProduction,
  });
  const identity = new Identity(cfg.passSecret, kv);
  const handlers = makeHandlers({
    commerce, identity, stripe: stripe as Stripe, stripeWebhookSecret: cfg.stripeWebhookSecret,
    printifyWebhookSecret: cfg.printifyWebhookSecret, gameServerApiKey: cfg.gameServerApiKey,
    siweDomain: new URL(cfg.publicBaseUrl).host,
  });
  built = { catalogKey: catalog, value: { commerce, handlers, identity, chain } };
  return built.value;
}

/** Wraps a handler so a missing setting answers 503 instead of crashing the page. */
export function route(name: keyof Handlers) {
  return async (req: Request) => {
    try {
      const shop = await getShop();
      return await (shop.handlers[name] as (r: Request) => Promise<Response>)(req);
    } catch (e) {
      console.error(`shop route ${name} unavailable:`, e);
      return Response.json({ error: "The shop isn't set up yet" }, { status: 503 });
    }
  };
}
