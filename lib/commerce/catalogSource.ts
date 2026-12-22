import { createHash } from "node:crypto";
import { Catalog, type Sku } from "./catalog";
import localCatalog from "./catalog.json";

// The catalog can live on IPFS. CATALOG_CID points to it and CATALOG_SHA256 pins its exact bytes,
// so a gateway (or anyone) serving a different file is refused. Without CATALOG_CID, the
// catalog.json next to this file is used. Publishing a new catalog = upload it, then change both values.

let cached: { key: string; catalog: Catalog; at: number } | undefined;

export async function loadCatalog(env: Record<string, string | undefined> = process.env): Promise<Catalog> {
  const cid = env.CATALOG_CID;
  const key = cid ? `${cid}:${env.CATALOG_SHA256}` : "local";
  if (cached && cached.key === key && Date.now() - cached.at < 5 * 60_000) return cached.catalog;

  let entries: Sku[];
  if (!cid) {
    entries = localCatalog as Sku[];
  } else {
    if (!/^[A-Za-z0-9]+$/.test(cid)) throw new Error("CATALOG_CID is not a valid CID");
    const expected = (env.CATALOG_SHA256 ?? "").toLowerCase().replace(/^0x/, "");
    if (!/^[0-9a-f]{64}$/.test(expected)) throw new Error("CATALOG_SHA256 must be set with CATALOG_CID");
    const gateway = (env.IPFS_GATEWAY_URL ?? "https://ipfs.io").replace(/\/$/, "");
    const res = await fetch(`${gateway}/ipfs/${cid}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Catalog download failed: ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    const got = createHash("sha256").update(bytes).digest("hex");
    if (got !== expected) throw new Error("Catalog from IPFS does not match CATALOG_SHA256; refusing it");
    entries = JSON.parse(bytes.toString("utf8"));
  }
  const catalog = new Catalog(entries);
  cached = { key, catalog, at: Date.now() };
  return catalog;
}
