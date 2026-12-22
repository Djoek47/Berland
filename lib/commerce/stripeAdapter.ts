import Stripe from "stripe";
import type { StripePort } from "./service";

export function stripeAdapter(secretKey: string): { port: StripePort; client: Stripe } {
  const client = new Stripe(secretKey);
  return {
    client,
    port: {
      async createCheckoutSession(p) {
        const s = await client.checkout.sessions.create({
          mode: "payment",
          line_items: [{ quantity: p.quantity, price_data: { currency: "usd", unit_amount: p.amountCents, product_data: { name: p.name } } }],
          metadata: { orderId: p.orderId },
          payment_intent_data: { metadata: { orderId: p.orderId } },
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
