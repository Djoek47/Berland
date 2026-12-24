import Stripe from "stripe";
import type { StripePort } from "./service";

export function stripeAdapter(secretKey: string): { port: StripePort; client: Stripe } {
  const client = new Stripe(secretKey);
  return {
    client,
    port: {
      async createCheckoutSession(p) {
        const metadata: Record<string, string> = p.cartId ? { cartId: p.cartId } : { orderId: p.orderId! };
        const s = await client.checkout.sessions.create({
          mode: "payment",
          line_items: (p.lines ?? [{ name: p.name, amountCents: p.amountCents, quantity: p.quantity }]).map((l) => ({
            quantity: l.quantity,
            price_data: { currency: "usd", unit_amount: l.amountCents, product_data: { name: l.name } },
          })),
          metadata,
          payment_intent_data: { metadata },
          customer_email: p.email,
          success_url: p.successUrl,
          cancel_url: p.cancelUrl,
        });
        if (!s.url) throw new Error("Stripe returned no checkout URL");
        return { id: s.id, url: s.url };
      },
    },
  };
}
