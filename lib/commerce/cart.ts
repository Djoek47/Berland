import { HttpError, type Catalog, type Sku } from "./catalog";

// The cart belongs to a wallet, not to a browser. The game adds to it with the headset's pass and the
// website shows the same cart once the player signs in with that wallet. It stores what and how many,
// never a price: prices are read from the catalog every time.

export const MAX_PER_LINE = 20;
export const MAX_LINES = 20;
export const CART_TTL_SECONDS = 60 * 60 * 24 * 30;

export interface CartLine {
  sku: string;
  variant?: string; // merch size/colour; may be chosen later on the website
  quantity: number;
}

export interface CartCheckout {
  id: string;
  wallet: string;
  orderIds: string[];
  amountUsdCents: number;
  lines: CartLine[];
}

export interface CartStore {
  lines(wallet: string): Promise<CartLine[]>;
  /** Atomically adds to or sets a line. Zero or less removes it. Returns false if the cart is full. */
  change(wallet: string, sku: string, variant: string | undefined, mode: "add" | "set", amount: number, max?: number): Promise<boolean>;
  clear(wallet: string): Promise<void>;
  saveCheckout(c: CartCheckout): Promise<void>;
  getCheckout(id: string): Promise<CartCheckout | undefined>;
  /** True the first time only. */
  markSettled(id: string): Promise<boolean>;
  addOrders(wallet: string, ids: string[]): Promise<void>;
  recentOrders(wallet: string): Promise<string[]>;
}

/** A cart line is identified by product and size. */
export const lineField = (sku: string, variant?: string) => `${sku}|${variant ?? ""}`;
export const parseField = (field: string, quantity: number): CartLine => {
  const i = field.indexOf("|");
  return { sku: field.slice(0, i), variant: field.slice(i + 1) || undefined, quantity };
};

export class MemoryCartStore implements CartStore {
  private carts = new Map<string, Map<string, number>>();
  private checkouts = new Map<string, CartCheckout>();
  private settled = new Set<string>();
  private orders = new Map<string, string[]>();

  async lines(wallet: string) {
    return Array.from(this.carts.get(wallet) ?? []).map(([f, q]) => parseField(f, q));
  }
  async change(wallet: string, sku: string, variant: string | undefined, mode: "add" | "set", amount: number, max = MAX_PER_LINE) {
    const cart = this.carts.get(wallet) ?? new Map<string, number>();
    this.carts.set(wallet, cart);
    const field = lineField(sku, variant);
    const current = cart.get(field) ?? 0;
    const next = Math.min(max, mode === "add" ? current + amount : amount);
    if (next <= 0) cart.delete(field);
    else if (!current && cart.size >= MAX_LINES) return false;
    else cart.set(field, next);
    return true;
  }
  async clear(wallet: string) {
    this.carts.delete(wallet);
  }
  async saveCheckout(c: CartCheckout) {
    this.checkouts.set(c.id, c);
  }
  async getCheckout(id: string) {
    return this.checkouts.get(id);
  }
  async markSettled(id: string) {
    if (this.settled.has(id)) return false;
    this.settled.add(id);
    return true;
  }
  async addOrders(wallet: string, ids: string[]) {
    this.orders.set(wallet, [...ids, ...(this.orders.get(wallet) ?? [])].slice(0, 20));
  }
  async recentOrders(wallet: string) {
    return this.orders.get(wallet) ?? [];
  }
}

export interface CartChange {
  sku?: unknown;
  variant?: unknown;
  quantity?: unknown;
  newVariant?: unknown;
}

const maxFor = (s: Sku) => (s.kind === "rental" ? 1 : MAX_PER_LINE);

export class Cart {
  constructor(private catalog: Catalog, private store: CartStore) {}

  private variant(sku: Sku, v: unknown): string | undefined {
    if (v === undefined || v === null || v === "") return undefined;
    // Object.keys so names like "constructor" aren't mistaken for a size.
    if (sku.kind !== "merch" || typeof v !== "string" || Object.keys(sku.printify.variantIds).indexOf(v) < 0) {
      throw new HttpError(400, "That size or colour isn't available");
    }
    return v;
  }

  private quantity(q: unknown, min: number): number {
    if (typeof q !== "number" || !Number.isInteger(q) || q < min || q > MAX_PER_LINE) {
      throw new HttpError(400, `Quantity must be ${min} to ${MAX_PER_LINE}`);
    }
    return q;
  }

  private sku(id: unknown): Sku {
    if (typeof id !== "string") throw new HttpError(400, "Missing product");
    return this.catalog.get(id);
  }

  async add(wallet: string, c: CartChange) {
    const sku = this.sku(c.sku);
    const ok = await this.store.change(wallet, sku.sku, this.variant(sku, c.variant), "add", this.quantity(c.quantity ?? 1, 1), maxFor(sku));
    if (!ok) throw new HttpError(409, "Your cart is full");
  }

  /** Sets a line's quantity (0 removes it) and can move it to another size. */
  async set(wallet: string, c: CartChange) {
    if (typeof c.sku !== "string") throw new HttpError(400, "Missing product");
    const quantity = this.quantity(c.quantity, 0);
    const from = typeof c.variant === "string" && c.variant ? c.variant : undefined;
    // Removing must work even for something that's no longer sold.
    if (quantity === 0) {
      await this.store.change(wallet, c.sku, from, "set", 0);
      return;
    }
    const sku = this.sku(c.sku);
    if (!(await this.store.lines(wallet)).some((l) => l.sku === sku.sku && l.variant === from)) {
      throw new HttpError(404, "That item isn't in your cart");
    }
    if (c.newVariant !== undefined) {
      const to = this.variant(sku, c.newVariant);
      if (to !== from) {
        await this.store.change(wallet, sku.sku, from, "set", 0);
        await this.store.change(wallet, sku.sku, to, "add", quantity, maxFor(sku));
        return;
      }
    }
    await this.store.change(wallet, sku.sku, this.variant(sku, from), "set", quantity, maxFor(sku));
  }

  async clear(wallet: string) {
    await this.store.clear(wallet);
  }

  /** The cart priced from today's catalog. Shipping is added at checkout. */
  async view(wallet: string) {
    const lines = await this.store.lines(wallet);
    lines.sort((a, b) => lineField(a.sku, a.variant).localeCompare(lineField(b.sku, b.variant)));
    const items = lines.map((l) => {
      const sku = this.catalog.all().find((s) => s.sku === l.sku);
      if (!sku) return { ...l, name: "No longer for sale", available: false, priceUsdCents: 0, lineTotalUsdCents: 0 };
      const variants = sku.kind === "merch" ? Object.keys(sku.printify.variantIds) : undefined;
      return {
        ...l, name: sku.name, kind: sku.kind, image: sku.image, store: sku.store, variants,
        available: true,
        needsVariant: !!variants && (!l.variant || variants.indexOf(l.variant) < 0),
        priceUsdCents: sku.priceUsdCents,
        lineTotalUsdCents: sku.priceUsdCents * l.quantity,
      };
    });
    return {
      wallet,
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotalUsdCents: items.reduce((n, i) => n + i.lineTotalUsdCents, 0),
    };
  }
}
