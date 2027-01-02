import { createHash } from "node:crypto";

export const DIGESTS = "pages.json";

export function digest(html) {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  return createHash("sha256").update(text).digest("hex").slice(0, 16);
}

export function changedPaths(served, built) {
  return Object.keys(built).filter((path) => served[path] !== built[path]);
}
