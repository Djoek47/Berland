import { createHmac, timingSafeEqual } from "node:crypto";
import type { ShippingAddress } from "./orders";

// Printify REST API v1 (https://developers.printify.com/). Only the calls this shop needs.
export interface PrintifyPort {
  shippingCostCents(productId: string, variantId: number, quantity: number, to: ShippingAddress): Promise<number>;
  createOrder(externalId: string, productId: string, variantId: number, quantity: number, to: ShippingAddress): Promise<string>;
  sendToProduction(printifyOrderId: string): Promise<void>;
}

const BASE = "https://api.printify.com/v1";

function addressTo(a: ShippingAddress) {
  return {
    first_name: a.firstName, last_name: a.lastName, email: a.email, phone: a.phone ?? "",
    country: a.country, region: a.region, address1: a.address1, address2: a.address2 ?? "",
    city: a.city, zip: a.zip,
  };
}

export function printifyClient(token: string, shopId: string, fetchImpl: typeof fetch = fetch): PrintifyPort {
  const call = async (path: string, body?: unknown) => {
    const res = await fetchImpl(`${BASE}/shops/${shopId}${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "Faberland-Shop" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Printify ${path} failed: ${res.status} ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : {};
  };
  return {
    async shippingCostCents(productId, variantId, quantity, to) {
      const r = await call("/orders/shipping.json", {
        line_items: [{ product_id: productId, variant_id: variantId, quantity }],
        address_to: addressTo(to),
      });
      if (typeof r.standard !== "number") throw new Error("Printify gave no standard shipping price");
      return r.standard; // Printify returns cents
    },
    async createOrder(externalId, productId, variantId, quantity, to) {
      const r = await call("/orders.json", {
        external_id: externalId,
        label: `Faberland ${externalId}`,
        line_items: [{ product_id: productId, variant_id: variantId, quantity }],
        shipping_method: 1,
        send_shipping_notification: true,
        address_to: addressTo(to),
      });
      if (!r.id) throw new Error("Printify returned no order id");
      return String(r.id);
    },
    async sendToProduction(printifyOrderId) {
      await call(`/orders/${printifyOrderId}/send_to_production.json`, {});
    },
  };
}

/** Printify signs webhooks: X-Pfy-Signature: sha256=<hex HMAC-SHA256 of the raw body>. */
export function verifyPrintifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header?.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const got = header.slice("sha256=".length);
  if (got.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(got, "hex"), Buffer.from(expected, "hex"));
}
