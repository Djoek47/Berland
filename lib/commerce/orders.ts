// Orders are the record of every payment and what was delivered for it. Every step is
// idempotent: a webhook delivered twice can't mint twice or print two hoodies.
export type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "fulfilling"
  | "fulfilled"
  | "printify_submitted"
  | "printify_in_production"
  | "shipped"
  | "delivered"
  | "failed";

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  country: string; // ISO code, e.g. CA
  region: string;
  address1: string;
  address2?: string;
  city: string;
  zip: string;
}

export interface Order {
  id: string; // also the on-chain orderId (bytes32 hex) for crypto orders
  sku: string;
  quantity: number;
  variant?: string; // merch size/colour key
  wallet?: `0x${string}`;
  shipping?: ShippingAddress;
  method: "card" | "crypto";
  amountUsdCents: number; // product + shipping
  shippingUsdCents: number;
  status: OrderStatus;
  stripeSessionId?: string;
  txHash?: string;
  mintTxHash?: string;
  printifyOrderId?: string;
  tracking?: { carrier?: string; number?: string; url?: string };
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderStore {
  create(o: Order): Promise<void>;
  get(id: string): Promise<Order | undefined>;
  findByPrintifyId(printifyOrderId: string): Promise<Order | undefined>;
  /** Atomically moves an order from one of `from` to `to`; returns false if it was in another state. */
  transition(id: string, from: OrderStatus[], to: OrderStatus, patch?: Partial<Order>): Promise<boolean>;
  update(id: string, patch: Partial<Order>): Promise<void>;
}

export class MemoryOrderStore implements OrderStore {
  private orders = new Map<string, Order>();
  async create(o: Order) {
    if (this.orders.has(o.id)) throw new Error(`Order ${o.id} exists`);
    this.orders.set(o.id, { ...o });
  }
  async get(id: string) {
    const o = this.orders.get(id);
    return o ? { ...o } : undefined;
  }
  async findByPrintifyId(pid: string) {
    for (const o of this.orders.values()) if (o.printifyOrderId === pid) return { ...o };
    return undefined;
  }
  async transition(id: string, from: OrderStatus[], to: OrderStatus, patch: Partial<Order> = {}) {
    const o = this.orders.get(id);
    if (!o || !from.includes(o.status)) return false;
    Object.assign(o, patch, { status: to, updatedAt: new Date().toISOString() });
    return true;
  }
  async update(id: string, patch: Partial<Order>) {
    const o = this.orders.get(id);
    if (o) Object.assign(o, patch, { updatedAt: new Date().toISOString() });
  }
}
