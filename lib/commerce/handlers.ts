import { timingSafeEqual } from "node:crypto";
import type Stripe from "stripe";
import { HttpError } from "./catalog";
import type { Identity } from "./pass";
import { verifyPrintifySignature } from "./printify";
import type { Commerce } from "./service";

// Framework-free handlers (standard Request -> Response). In the Faberland Shop (Next.js),
// each one becomes an app/api/.../route.ts that calls the matching function.

export interface HandlerDeps {
  commerce: Commerce;
  identity: Identity;
  stripe: Stripe;
  stripeWebhookSecret: string;
  printifyWebhookSecret: string;
  gameServerApiKey: string;
  siweDomain: string; // e.g. faberland.online
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

async function guard(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.message }, e.status);
    const msg = e instanceof Error ? e.message : String(e);
    // Identity and validation errors are the caller's; everything else is ours.
    const clientish = /expired|invalid|signature|nonce|malformed|unknown|wallet|code/i.test(msg);
    return json({ error: clientish ? msg : "Something went wrong" }, clientish ? 400 : 500);
  }
}

const sameKey = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function makeHandlers(d: HandlerDeps) {
  return {
    /** POST {sku, quantity?, wallet?, variant?, shipping?} -> {orderId, url} (Stripe test mode) */
    cardCheckout: (r: Request) => guard(async () => json(await d.commerce.startCardCheckout(await r.json()))),

    /** POST same body, wallet required -> {orderId, quote, signature}; the wallet then calls FaberlandCheckout.buy */
    cryptoQuote: (r: Request) => guard(async () => json(await d.commerce.startCryptoCheckout(await r.json()))),

    /** Stripe webhook: verifies the signature on the raw body. */
    stripeWebhook: (r: Request) =>
      guard(async () => {
        const raw = await r.text();
        let event: Stripe.Event;
        try {
          event = d.stripe.webhooks.constructEvent(raw, r.headers.get("stripe-signature") ?? "", d.stripeWebhookSecret);
        } catch {
          return json({ error: "Bad signature" }, 400);
        }
        await d.commerce.onStripeEvent(event as any);
        return json({ received: true });
      }),

    /** Printify webhook: X-Pfy-Signature check, then answer 200 quickly (Printify pauses failing hooks). */
    printifyWebhook: (r: Request) =>
      guard(async () => {
        const raw = await r.text();
        if (!verifyPrintifySignature(raw, r.headers.get("x-pfy-signature"), d.printifyWebhookSecret)) return json({ error: "Bad signature" }, 401);
        await d.commerce.onPrintifyEvent(JSON.parse(raw));
        return json({ received: true });
      }),

    /** POST {wallet} -> {message} to sign in the wallet app */
    signInChallenge: (r: Request) =>
      guard(async () => {
        const { wallet } = await r.json();
        return json(await d.identity.challenge(wallet, d.siweDomain));
      }),

    /** Headset: POST -> {deviceCode, userCode}; show userCode as a QR to <shop>/link?code=... */
    linkStart: () => guard(async () => json(await d.identity.startLink())),

    /** Phone: POST {userCode, message, signature} after signing the challenge */
    linkApprove: (r: Request) =>
      guard(async () => {
        const { userCode, message, signature } = await r.json();
        const wallet = await d.identity.signIn(message, signature);
        await d.identity.approveLink(userCode, wallet);
        return json({ ok: true, wallet });
      }),

    /** Headset polls: POST {deviceCode} -> {status:"pending"} | {status:"ok", pass, wallet} */
    linkPoll: (r: Request) =>
      guard(async () => {
        const { deviceCode } = await r.json();
        return json(await d.identity.pollLink(deviceCode));
      }),

    /** Unreal dedicated server only: POST {pass} with header X-Game-Server-Key -> {wallet, exp} */
    passVerify: (r: Request) =>
      guard(async () => {
        if (!sameKey(r.headers.get("x-game-server-key") ?? "", d.gameServerApiKey)) return json({ error: "Forbidden" }, 403);
        const { pass } = await r.json();
        const claims = d.identity.verifyPass(pass);
        return json({ wallet: claims.wallet, exp: claims.exp, sid: claims.sid });
      }),

    /** GET ?placeId=&wallet= -> {allowed, reason}; for the website and for debugging (the game reads the chain itself). */
    access: (r: Request) =>
      guard(async () => {
        const u = new URL(r.url);
        return json(await d.commerce.hasAccess(u.searchParams.get("placeId") ?? "", u.searchParams.get("wallet") ?? ""));
      }),
  };
}

export type Handlers = ReturnType<typeof makeHandlers>;
