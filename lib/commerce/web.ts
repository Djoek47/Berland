import { Cart } from "./cart";
import { HttpError } from "./catalog";
import { loadCatalog } from "./catalogSource";
import { Identity } from "./pass";
import { getStores } from "./stores";

// Sign-in and cart routes. They need only PASS_SECRET and REDIS_URL, so the cart works before
// payments, the printer or the chain are set up. Checkout (app/api/cart/checkout) needs the full shop.

export const PASS_COOKIE = "fl_pass";
const PASS_SECONDS = 12 * 3600;

export async function getIdentity() {
  const secret = process.env.PASS_SECRET;
  if (!secret) throw new Error("Missing environment variable PASS_SECRET");
  const { kv } = await getStores();
  return new Identity(secret, kv);
}

const siteHost = (req: Request) => new URL(process.env.PUBLIC_BASE_URL || req.url).host;

/**
 * The player's wallet, from the headset's "Authorization: Bearer <pass>" or the website's cookie.
 * A change made with the cookie must be sent as JSON, which another website can't do on the player's behalf.
 */
export async function signedInWallet(req: Request, identity: Identity): Promise<`0x${string}`> {
  const header = req.headers.get("authorization") ?? "";
  let token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    token = new RegExp(`(?:^|;\\s*)${PASS_COOKIE}=([^;]+)`).exec(req.headers.get("cookie") ?? "")?.[1] ?? "";
    if (token && req.method !== "GET" && !(req.headers.get("content-type") ?? "").startsWith("application/json")) {
      throw new HttpError(415, "Send this as application/json");
    }
  }
  if (!token) throw new HttpError(401, "Sign in to see your cart");
  try {
    return identity.verifyPass(token).wallet;
  } catch {
    throw new HttpError(401, "Your sign-in has expired");
  }
}

const passCookie = (req: Request, value: string, maxAge: number) =>
  `${PASS_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}` +
  (new URL(req.url).hostname === "localhost" ? "" : "; Secure");

const reply = (body: unknown, status = 200, cookie?: string) => {
  const headers: Record<string, string> = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  if (cookie) headers["Set-Cookie"] = cookie;
  return new Response(JSON.stringify(body), { status, headers });
};

export async function guard(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof HttpError) return reply({ error: e.message }, e.status);
    const msg = e instanceof Error ? e.message : String(e);
    if (/sign-in expired|signature|nonce|code expired|link expired|another wallet|invalid address|address ".*" is invalid/i.test(msg)) {
      return reply({ error: msg.split("\n")[0] }, 400);
    }
    console.error("shop request failed:", e);
    return reply({ error: "The shop isn't available right now" }, 503);
  }
}

async function body(req: Request): Promise<Record<string, unknown>> {
  const data = await req.json().catch(() => null);
  if (!data || typeof data !== "object") throw new HttpError(400, "Send a JSON body");
  return data as Record<string, unknown>;
}

// ---------------------------------------------------------------- sign-in

export const signInChallenge = (req: Request) =>
  guard(async () => {
    const { wallet } = await body(req);
    return reply(await (await getIdentity()).challenge(String(wallet), siteHost(req)));
  });

export const linkStart = () => guard(async () => reply(await (await getIdentity()).startLink()));

/** The phone approves the headset's code, and is signed in to the website with the same wallet. */
export const linkApprove = (req: Request) =>
  guard(async () => {
    const { userCode, message, signature } = await body(req);
    const identity = await getIdentity();
    const wallet = await identity.signIn(String(message), signature as `0x${string}`);
    await identity.approveLink(String(userCode), wallet);
    return reply({ ok: true, wallet }, 200, passCookie(req, identity.issuePass(wallet, PASS_SECONDS), PASS_SECONDS));
  });

export const linkPoll = (req: Request) =>
  guard(async () => {
    const { deviceCode } = await body(req);
    return reply(await (await getIdentity()).pollLink(String(deviceCode)));
  });

/** Website sign-in: POST {message, signature}. */
export const signIn = (req: Request) =>
  guard(async () => {
    const { message, signature } = await body(req);
    const identity = await getIdentity();
    const wallet = await identity.signIn(String(message), signature as `0x${string}`);
    return reply({ ok: true, wallet }, 200, passCookie(req, identity.issuePass(wallet, PASS_SECONDS), PASS_SECONDS));
  });

export const signOut = async (req: Request) => reply({ ok: true }, 200, passCookie(req, "", 0));

// ---------------------------------------------------------------- cart

async function cartFor(req: Request) {
  const wallet = await signedInWallet(req, await getIdentity());
  const { carts, orders } = await getStores();
  const catalog = await loadCatalog();
  const cart = new Cart(catalog, carts);
  const view = async () => {
    const recent = [];
    for (const id of await carts.recentOrders(wallet)) {
      const o = await orders.get(id);
      // Checkouts that were opened and never paid aren't orders the player cares about.
      if (!o || o.status === "awaiting_payment") continue;
      const name = catalog.all().find((s) => s.sku === o.sku)?.name ?? o.sku;
      recent.push({ id: o.id, status: o.status, sku: o.sku, name, variant: o.variant, quantity: o.quantity });
    }
    return reply({ ...(await cart.view(wallet)), orders: recent });
  };
  return { wallet, cart, view };
}

export const getCart = (req: Request) => guard(async () => (await cartFor(req)).view());

export const addToCart = (req: Request) =>
  guard(async () => {
    const { wallet, cart, view } = await cartFor(req);
    await cart.add(wallet, await body(req));
    return view();
  });

export const updateCartLine = (req: Request) =>
  guard(async () => {
    const { wallet, cart, view } = await cartFor(req);
    await cart.set(wallet, await body(req));
    return view();
  });

export const clearCart = (req: Request) =>
  guard(async () => {
    const { wallet, cart, view } = await cartFor(req);
    await cart.clear(wallet);
    return view();
  });
