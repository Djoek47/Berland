import { Cart } from "./cart";
import { HttpError } from "./catalog";
import { loadCatalog } from "./catalogSource";
import type { ShippingAddress } from "./orders";
import { getShop } from "./shop";
import { getStores } from "./stores";
import { getIdentity, guard, signedInWallet } from "./web";

/** POST {shipping?} -> {url}: one Stripe test-mode payment for everything in the signed-in player's cart. */
export const checkoutCart = (req: Request) =>
  guard(async () => {
    const wallet = await signedInWallet(req, await getIdentity());
    const { carts } = await getStores();
    const view = await new Cart(await loadCatalog(), carts).view(wallet);
    const data = (await req.json().catch(() => ({}))) as { shipping?: ShippingAddress };
    for (const item of view.items) {
      if (!item.available) throw new HttpError(409, "Remove the item that's no longer for sale");
      if ("needsVariant" in item && item.needsVariant) throw new HttpError(400, `Pick a size for ${item.name}`);
    }
    const lines = view.items.map((i) => ({
      sku: i.sku,
      variant: i.variant,
      quantity: i.quantity,
      shipping: "kind" in i && i.kind === "merch" ? data.shipping : undefined,
    }));
    const { commerce } = await getShop();
    const { url } = await commerce.startCartCheckout(wallet, lines);
    return Response.json({ url });
  });
