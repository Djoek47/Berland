// The price list lives on the server. Buyers send a SKU and a quantity, never a price.
/** Shown in the shop; optional. */
export interface SkuDisplay {
  description?: string;
  image?: string; // https or ipfs:// picture
  packageCid?: string; // IPFS CID of the item's game package (virtual items)
  category?: "merch" | "skin" | "access" | "other";
  store?: string; // which in-world store sells it, e.g. "fashion-district" or a seller's store id
}

export type Sku = SkuDisplay & (
  | { sku: string; kind: "item"; name: string; itemId: number; priceUsdCents: number }
  | { sku: string; kind: "rental"; name: string; placeId: number; seconds: number; priceUsdCents: number }
  | {
      sku: string;
      kind: "merch";
      name: string;
      priceUsdCents: number; // product price; shipping is quoted by Printify and added
      printify: { productId: string; variantIds: Record<string, number> }; // size/colour -> variant id
      twinItemId?: number; // optional digital twin minted to the buyer's wallet (wear it in Faberland)
    });

export class Catalog {
  private bySku = new Map<string, Sku>();
  constructor(entries: Sku[]) {
    for (const e of entries) {
      if (e.priceUsdCents <= 0 || !Number.isInteger(e.priceUsdCents)) throw new Error(`Bad price for ${e.sku}`);
      this.bySku.set(e.sku, e);
    }
  }
  get(sku: string): Sku {
    const e = this.bySku.get(sku);
    if (!e) throw new HttpError(404, `Unknown product ${sku}`);
    return e;
  }
  all(): Sku[] {
    return [...this.bySku.values()];
  }
  /** What the shop page may show: no Printify ids or internal numbers. */
  publicList() {
    return this.all().map((s) => ({
      sku: s.sku, kind: s.kind, name: s.name, priceUsdCents: s.priceUsdCents,
      description: s.description, image: s.image, category: s.category, store: s.store,
      variants: s.kind === "merch" ? Object.keys(s.printify.variantIds) : undefined,
      needsWallet: s.kind !== "merch",
      needsShipping: s.kind === "merch",
    }));
  }
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** USD cents -> USDC base units (6 decimals). */
export const centsToUsdc = (cents: number): bigint => BigInt(cents) * BigInt(10000);
