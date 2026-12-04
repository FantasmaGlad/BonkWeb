import { normalizePath } from "../router/address";

export type View = "home" | "marketplace" | "docs" | "download";

export const PATHS: Record<View, string> = {
  home: "/",
  marketplace: "/images/",
  docs: "/docs/",
  download: "/install/",
};

export const COMMANDS_ANCHOR = "commands";

export const viewOf = (path: string): View => {
  const normal = normalizePath(path);
  const found = (Object.keys(PATHS) as View[]).find((view) => PATHS[view] === normal);
  return found ?? "home";
};
