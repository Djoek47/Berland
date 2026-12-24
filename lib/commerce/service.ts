import { randomBytes } from "node:crypto";
import { getAddress, isAddress, type Hex } from "viem";
import { Catalog, HttpError, centsToUsdc, type Sku } from "./catalog";
import { Action, type ChainPort, type Purchase } from "./chain";
import type { CartStore } from "./cart";
import type { Order, OrderStore, ShippingAddress } from "./orders";
import type { PrintifyPort } from "./printify";

// One pipeline for both payment systems:
//   card   -> Stripe Checkout -> webhook -> fulfil (mint / rent on chain, or Printify)
//   crypto -> signed quote -> buyer pays FaberlandCheckout -> Purchased event -> fulfil the off-chain part
// Prices always come from the catalog on the server.

export interface StripePort {
  createCheckoutSession(p: {
    orderId?: string;
    cartId?: string;
    name: string;
    amountCents: number;
    quantity: number;
    /** One line per cart item; replaces name/amountCents/quantity on the Stripe page. */
    lines?: { name: string; amountCents: number; quantity: number }[];
    email?: string;
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ id: string; url: string }>;
}

export interface CheckoutRequest {
  sku: string;
  quantity?: number;
  wallet?: string;
  variant?: string;
  shipping?: ShippingAddress;
}

export interface Deps {
  catalog: Catalog;
  orders: OrderStore;
  chain: ChainPort;
  printify: PrintifyPort;
  stripe: StripePort;
  usdcAddress: `0x${string}`;
  publicBaseUrl: string;
  printifySendToProduction: boolean;
  quoteTtlSeconds?: number;
  carts?: CartStore;
  log?: (msg: string, extra?: unknown) => void;
}

const newOrderId = (): Hex => `0x${randomBytes(32).toString("hex")}`;

export class Commerce {
  constructor(private d: Deps) {}
  private log(msg: string, extra?: unknown) {
    (this.d.log ?? console.log)(`[commerce] ${msg}`, extra ?? "");
  }

  // ------------------------------------------------------------ pricing

  private async price(req: CheckoutRequest): Promise<{ sku: Sku; quantity: number; wallet?: `0x${string}`; shippingCents: number; totalCents: number; variantId?: number }> {
    const sku = this.d.catalog.get(req.sku);
    const quantity = req.quantity ?? 1;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new HttpError(400, "Quantity must be 1 to 20");
    let wallet: `0x${string}` | undefined;
    if (req.wallet !== undefined) {
      if (!isAddress(req.wallet)) throw new HttpError(400, "Invalid wallet address");
      wallet = getAddress(req.wallet);
    }
    if ((sku.kind === "item" || sku.kind === "rental") && !wallet) throw new HttpError(400, "A wallet is needed to receive this item");
    let shippingCents = 0;
    let variantId: number | undefined;
    if (sku.kind === "merch") {
      if (!req.shipping) throw new HttpError(400, "A shipping address is needed for merch");
      variantId = req.variant ? sku.printify.variantIds[req.variant] : undefined;
      if (!variantId) throw new HttpError(400, "Pick a size and colour");
      shippingCents = await this.d.printify.shippingCostCents(sku.printify.productId, variantId, quantity, req.shipping);
    }
    if (sku.kind === "rental" && quantity !== 1) throw new HttpError(400, "Rent one term at a time");
    return { sku, quantity, wallet, shippingCents, totalCents: sku.priceUsdCents * quantity + shippingCents, variantId };
  }

  private async newOrder(req: CheckoutRequest, method: Order["method"]) {
    const p = await this.price(req);
    const now = new Date().toISOString();
    const order: Order = {
      id: newOrderId(), sku: p.sku.sku, quantity: p.quantity, variant: req.variant, wallet: p.wallet,
      shipping: req.shipping, method, amountUsdCents: p.totalCents, shippingUsdCents: p.shippingCents,
      status: "awaiting_payment", createdAt: now, updatedAt: now,
    };
    await this.d.orders.create(order);
    return { order, ...p };
  }

  // ------------------------------------------------------------ card (Stripe)

  async startCardCheckout(req: CheckoutRequest): Promise<{ orderId: string; url: string }> {
    const { order, sku, totalCents } = await this.newOrder(req, "card");
    const session = await this.d.stripe.createCheckoutSession({
      orderId: order.id,
      name: sku.name,
      amountCents: totalCents, // one line for the whole order, shipping included
      quantity: 1,
      email: req.shipping?.email,
      successUrl: `${this.d.publicBaseUrl}/order/${order.id}?paid=1`,
      cancelUrl: `${this.d.publicBaseUrl}/order/${order.id}?canceled=1`,
    });
    await this.d.orders.update(order.id, { stripeSessionId: session.id });
    return { orderId: order.id, url: session.url };
  }

  /**
   * One card payment for a whole cart. Each line becomes its own order (so delivery stays per item),
   * all paid by the same Stripe session.
   */
  async startCartCheckout(wallet: string, lines: CheckoutRequest[]): Promise<{ cartId: string; url: string; orderIds: string[] }> {
    if (!this.d.carts) throw new Error("No cart store");
    if (!lines.length) throw new HttpError(400, "Your cart is empty");
    const cartId = newOrderId();
    const made: { order: Order; sku: Sku; totalCents: number }[] = [];
    for (const line of lines) made.push(await this.newOrder({ ...line, wallet }, "card"));
    const orderIds = made.map((m) => m.order.id);
    const amountUsdCents = made.reduce((n, m) => n + m.totalCents, 0);
    await this.d.carts.saveCheckout({
      id: cartId, wallet: made[0].order.wallet!, orderIds, amountUsdCents,
      lines: lines.map((l) => ({ sku: l.sku, variant: l.variant, quantity: l.quantity ?? 1 })),
    });
    const session = await this.d.stripe.createCheckoutSession({
      cartId,
      name: "Faberland cart",
      amountCents: amountUsdCents,
      quantity: 1,
      // Shipping is folded into each merch line, so the Stripe total matches the orders exactly.
      lines: made.map((m) => ({
        name: `${m.sku.name}${m.order.variant ? `, ${m.order.variant}` : ""}${m.order.quantity > 1 ? ` x ${m.order.quantity}` : ""}${m.order.shippingUsdCents ? " (shipping included)" : ""}`,
        amountCents: m.totalCents,
        quantity: 1,
      })),
      email: lines.find((l) => l.shipping?.email)?.shipping?.email,
      successUrl: `${this.d.publicBaseUrl}/cart?paid=1`,
      cancelUrl: `${this.d.publicBaseUrl}/cart?canceled=1`,
    });
    for (const id of orderIds) await this.d.orders.update(id, { stripeSessionId: session.id });
    await this.d.carts.addOrders(made[0].order.wallet!, orderIds);
    return { cartId, url: session.url, orderIds };
  }

  private async onCartPaid(cartId: string, s: { id: string; amount_total: number; currency?: string }) {
    const checkout = await this.d.carts?.getCheckout(cartId);
    if (!checkout) return this.log("Stripe paid an unknown cart", cartId);
    if (s.amount_total !== checkout.amountUsdCents || (s.currency ?? "usd") !== "usd") {
      for (const id of checkout.orderIds) {
        await this.d.orders.transition(id, ["awaiting_payment"], "failed", { error: `Cart paid ${s.amount_total} ${s.currency}, expected ${checkout.amountUsdCents} usd` });
      }
      return;
    }
    // Each step only moves an order forward once, so a repeated or half-finished notice is safe to redo.
    for (const id of checkout.orderIds) {
      if (await this.d.orders.transition(id, ["awaiting_payment"], "paid", { stripeSessionId: s.id })) await this.fulfil(id);
    }
    // Take what was bought out of the cart, once. Anything added since stays.
    if (await this.d.carts!.markSettled(cartId)) {
      for (const l of checkout.lines) await this.d.carts!.change(checkout.wallet, l.sku, l.variant, "add", -l.quantity);
    }
  }

  /** Called with a verified Stripe event (see handlers.ts). */
  async onStripeEvent(event: { type: string; data: { object: any } }): Promise<void> {
    if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") return;
    const s = event.data.object;
    if (s.payment_status !== "paid") return;
    if (s.metadata?.cartId) return this.onCartPaid(s.metadata.cartId as string, s);
    const orderId = s.metadata?.orderId as string | undefined;
    if (!orderId) return;
    const order = await this.d.orders.get(orderId);
    if (!order) return this.log("Stripe paid an unknown order", orderId);
    if (s.amount_total !== order.amountUsdCents || (s.currency ?? "usd") !== "usd") {
      await this.d.orders.update(orderId, { status: "failed", error: `Paid ${s.amount_total} ${s.currency}, expected ${order.amountUsdCents} usd` });
      return;
    }
    if (!(await this.d.orders.transition(orderId, ["awaiting_payment"], "paid", { stripeSessionId: s.id }))) return; // duplicate
    await this.fulfil(orderId);
  }

  // ------------------------------------------------------------ crypto (USDC on Base)

  async startCryptoCheckout(req: CheckoutRequest) {
    if (!req.wallet) throw new HttpError(400, "Connect a wallet to pay with crypto");
    const { order, sku, quantity, wallet } = await this.newOrder(req, "crypto");
    const action = sku.kind === "item" ? Action.MintItem : sku.kind === "rental" ? Action.RentPlace : Action.Merch;
    const targetId = sku.kind === "item" ? BigInt(sku.itemId) : sku.kind === "rental" ? BigInt(sku.placeId) : BigInt(0);
    const qty = sku.kind === "rental" ? BigInt(sku.seconds) : BigInt(quantity);
    const deadline = BigInt(Math.floor(Date.now() / 1000) + (this.d.quoteTtlSeconds ?? 900));
    const quote = {
      orderId: order.id as Hex, buyer: wallet!, payToken: this.d.usdcAddress,
      amount: centsToUsdc(order.amountUsdCents), action, targetId, quantity: qty, deadline,
    };
    const signature = await this.d.chain.signQuote(quote);
    return {
      orderId: order.id,
      quote: Object.fromEntries(Object.entries(quote).map(([k, v]) => [k, typeof v === "bigint" ? v.toString() : v])),
      signature,
    };
  }

  /** Called for each Purchased event the watcher finds on chain. */
  async onPurchase(p: Purchase): Promise<void> {
    const order = await this.d.orders.get(p.orderId);
    if (!order) return this.log("Purchase for unknown order (paid on chain, nothing to do off chain)", p.orderId);
    if (order.method !== "crypto" || p.buyer.toLowerCase() !== order.wallet?.toLowerCase() || p.amount !== centsToUsdc(order.amountUsdCents)) {
      await this.d.orders.update(order.id, { status: "failed", error: "On-chain purchase does not match the order" });
      return;
    }
    if (!(await this.d.orders.transition(order.id, ["awaiting_payment"], "paid", { txHash: p.txHash }))) return;
    if (p.action === Action.MintItem || p.action === Action.RentPlace) {
      // Delivered by the contract in the same transaction.
      await this.d.orders.transition(order.id, ["paid"], "fulfilled", { mintTxHash: p.txHash });
      return;
    }
    await this.fulfil(order.id);
  }

  // ------------------------------------------------------------ fulfilment

  async fulfil(orderId: string): Promise<void> {
    if (!(await this.d.orders.transition(orderId, ["paid"], "fulfilling"))) return;
    const order = (await this.d.orders.get(orderId))!;
    const sku = this.d.catalog.get(order.sku);
    try {
      if (sku.kind === "item") {
        const tx = await this.d.chain.mintItem(order.wallet!, BigInt(sku.itemId), BigInt(order.quantity));
        await this.d.orders.transition(orderId, ["fulfilling"], "fulfilled", { mintTxHash: tx });
      } else if (sku.kind === "rental") {
        const tx = await this.d.chain.rent(BigInt(sku.placeId), order.wallet!, BigInt(sku.seconds));
        await this.d.orders.transition(orderId, ["fulfilling"], "fulfilled", { mintTxHash: tx });
      } else {
        const variantId = sku.printify.variantIds[order.variant!];
        const printifyOrderId = await this.d.printify.createOrder(orderId, sku.printify.productId, variantId, order.quantity, order.shipping!);
        let status: Order["status"] = "printify_submitted";
        if (this.d.printifySendToProduction) {
          await this.d.printify.sendToProduction(printifyOrderId);
          status = "printify_in_production";
        }
        let mintTxHash: string | undefined;
        if (sku.twinItemId !== undefined && order.wallet) {
          mintTxHash = await this.d.chain.mintItem(order.wallet, BigInt(sku.twinItemId), BigInt(order.quantity));
        }
        await this.d.orders.transition(orderId, ["fulfilling"], status, { printifyOrderId, mintTxHash });
      }
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      await this.d.orders.transition(orderId, ["fulfilling"], "failed", { error });
      this.log("Fulfilment failed; needs a refund or a retry", { orderId, error });
    }
  }

  // ------------------------------------------------------------ Printify updates

  async onPrintifyEvent(event: { type: string; resource?: { id?: string; data?: any } }): Promise<void> {
    const pid = event.resource?.id;
    if (!pid) return;
    const order = await this.d.orders.findByPrintifyId(String(pid));
    if (!order) return;
    const data = event.resource?.data ?? {};
    if (event.type === "order:sent-to-production") {
      await this.d.orders.transition(order.id, ["printify_submitted"], "printify_in_production");
    } else if (event.type === "order:shipment:created") {
      await this.d.orders.transition(order.id, ["printify_submitted", "printify_in_production"], "shipped", {
        tracking: { carrier: data.carrier?.code, number: data.carrier?.tracking_number, url: data.carrier?.tracking_url },
      });
    } else if (event.type === "order:shipment:delivered") {
      await this.d.orders.transition(order.id, ["shipped", "printify_in_production", "printify_submitted"], "delivered");
    }
  }

  /** Order status for the buyer's order page. The id is 32 random bytes, so it can't be guessed. */
  async publicOrder(id: string) {
    if (!/^0x[0-9a-f]{64}$/.test(id)) throw new HttpError(400, "Invalid order id");
    const o = await this.d.orders.get(id);
    if (!o) throw new HttpError(404, "Order not found");
    const sku = this.d.catalog.get(o.sku);
    return {
      id: o.id, status: o.status, name: sku.name, kind: sku.kind, quantity: o.quantity, variant: o.variant,
      method: o.method, amountUsdCents: o.amountUsdCents, tracking: o.tracking ?? null,
    };
  }

  async hasAccess(placeId: string, wallet: string) {
    if (!/^\d+$/.test(placeId)) throw new HttpError(400, "placeId must be a number");
    if (!isAddress(wallet)) throw new HttpError(400, "Invalid wallet");
    return this.d.chain.hasAccess(BigInt(placeId), getAddress(wallet));
  }
}
