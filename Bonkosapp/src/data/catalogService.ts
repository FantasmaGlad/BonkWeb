import type { Catalog } from "../types/catalog";
import { TRUSTED_KEYS } from "./catalogKeys";
import { ed25519Available, verifiedText } from "./catalogSignature";
import { CATALOG_FILE, CATALOG_SIGNATURE } from "./links";

const bytes = async (url: string): Promise<Uint8Array<ArrayBuffer>> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(String(response.status));
  }
  return new Uint8Array(await response.arrayBuffer());
};

export type CatalogState = { catalog: Catalog | null; failed: boolean };

export const loadCatalog = async (): Promise<Catalog> => {
  const [manifest, signature] = await Promise.all([bytes(CATALOG_FILE), bytes(CATALOG_SIGNATURE)]);
  if (!(await ed25519Available())) {
    console.warn("Bonk catalog: this browser cannot check Ed25519 signatures, shown unchecked");
    return JSON.parse(new TextDecoder().decode(manifest));
  }
  return JSON.parse(await verifiedText(manifest, signature, TRUSTED_KEYS, Date.now() / 1000));
};

export const readCatalog = (): Promise<CatalogState> =>
  loadCatalog().then(
    (catalog) => ({ catalog, failed: false }),
    () => ({ catalog: null, failed: true }),
  );
