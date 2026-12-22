import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { getAddress, verifyMessage, type Hex } from "viem";

// Player identity for the game.
//  1. The headset asks for a link code and shows it as a QR code.
//  2. The player opens the shop on their phone, signs a message with their wallet (proves they own it)
//     and approves the code.
//  3. The headset gets a "pass": a short-lived token naming the wallet, signed by this service.
//  4. On joining a server, the game sends the pass; the Unreal server asks /pass/verify which wallet it is.
// The pass never contains a private key, and the headset never holds the player's main key.

export interface Kv {
  get(key: string): Promise<string | undefined>;
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  del(key: string): Promise<void>;
}

export class MemoryKv implements Kv {
  private m = new Map<string, { v: string; exp: number }>();
  constructor(private now: () => number = Date.now) {}
  async get(k: string) {
    const e = this.m.get(k);
    if (!e) return undefined;
    if (e.exp < this.now()) {
      this.m.delete(k);
      return undefined;
    }
    return e.v;
  }
  async set(k: string, v: string, ttl: number) {
    this.m.set(k, { v, exp: this.now() + ttl * 1000 });
  }
  async del(k: string) {
    this.m.delete(k);
  }
}

const b64u = (b: Buffer | string) => Buffer.from(b).toString("base64url");

export interface PassClaims {
  wallet: `0x${string}`;
  sid: string;
  exp: number; // unix seconds
}

export type MessageVerifier = (a: { address: `0x${string}`; message: string; signature: Hex }) => Promise<boolean>;

export class Identity {
  constructor(
    private secret: string,
    private kv: Kv,
    private appName = "Faberland",
    private verify: MessageVerifier = (a) => verifyMessage(a),
    private now: () => number = Date.now,
  ) {
    if (secret.length < 32) throw new Error("PASS_SECRET must be at least 32 characters");
  }

  // ---- wallet sign-in (EIP-191 message) ----

  async challenge(walletRaw: string, domain: string): Promise<{ message: string; nonce: string }> {
    const wallet = getAddress(walletRaw);
    const nonce = randomBytes(16).toString("hex");
    const issued = new Date(this.now()).toISOString();
    const message =
      `${domain} wants you to sign in to ${this.appName} with your wallet:\n${wallet}\n\n` +
      `This only proves you own this wallet. It costs nothing and moves no money.\n\n` +
      `Nonce: ${nonce}\nIssued At: ${issued}`;
    await this.kv.set(`nonce:${nonce}`, wallet, 600);
    return { message, nonce };
  }

  /** Returns the wallet if the signature is valid and the nonce unused. */
  async signIn(message: string, signature: Hex): Promise<`0x${string}`> {
    const nonce = /Nonce: ([0-9a-f]{32})/.exec(message)?.[1];
    if (!nonce) throw new Error("Message has no nonce");
    const wallet = (await this.kv.get(`nonce:${nonce}`)) as `0x${string}` | undefined;
    if (!wallet) throw new Error("Sign-in expired or already used");
    if (!message.includes(`\n${wallet}\n`)) throw new Error("Message is for another wallet");
    await this.kv.del(`nonce:${nonce}`); // single use
    const ok = await this.verify({ address: wallet, message, signature });
    if (!ok) throw new Error("Signature does not match the wallet");
    return wallet;
  }

  // ---- passes ----

  issuePass(wallet: `0x${string}`, ttlSeconds = 12 * 3600): string {
    const claims: PassClaims = { wallet: getAddress(wallet), sid: randomBytes(8).toString("hex"), exp: Math.floor(this.now() / 1000) + ttlSeconds };
    const body = b64u(JSON.stringify(claims));
    return `${body}.${b64u(createHmac("sha256", this.secret).update(body).digest())}`;
  }

  verifyPass(token: string): PassClaims {
    const [body, sig] = token.split(".");
    if (!body || !sig) throw new Error("Malformed pass");
    const expected = createHmac("sha256", this.secret).update(body).digest();
    const got = Buffer.from(sig, "base64url");
    if (got.length !== expected.length || !timingSafeEqual(got, expected)) throw new Error("Pass signature invalid");
    const claims = JSON.parse(Buffer.from(body, "base64url").toString()) as PassClaims;
    if (claims.exp < Math.floor(this.now() / 1000)) throw new Error("Pass expired");
    return claims;
  }

  // ---- headset link (device code) ----

  async startLink(): Promise<{ deviceCode: string; userCode: string; expiresIn: number }> {
    const deviceCode = randomBytes(24).toString("base64url");
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
    const bytes = randomBytes(8);
    const userCode = [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
    await this.kv.set(`link:user:${userCode}`, deviceCode, 600);
    await this.kv.set(`link:device:${deviceCode}`, "pending", 600);
    return { deviceCode, userCode, expiresIn: 600 };
  }

  async approveLink(userCode: string, wallet: `0x${string}`): Promise<void> {
    const deviceCode = await this.kv.get(`link:user:${userCode.toUpperCase()}`);
    if (!deviceCode) throw new Error("Code expired or unknown");
    await this.kv.del(`link:user:${userCode.toUpperCase()}`);
    await this.kv.set(`link:device:${deviceCode}`, `ok:${wallet}`, 600);
  }

  async pollLink(deviceCode: string): Promise<{ status: "pending" } | { status: "ok"; pass: string; wallet: string }> {
    const v = await this.kv.get(`link:device:${deviceCode}`);
    if (!v) throw new Error("Link expired");
    if (v === "pending") return { status: "pending" };
    await this.kv.del(`link:device:${deviceCode}`); // the pass is handed out once
    const wallet = v.slice(3) as `0x${string}`;
    return { status: "ok", pass: this.issuePass(wallet), wallet };
  }
}
