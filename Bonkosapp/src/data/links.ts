export const SITE = "https://bonk-os.app";
export const SOURCE = "https://github.com/FantasmaGlad/Bonk";
export const RELEASES = `${SOURCE}/releases/latest`;
export const releaseNotes = (tag: string): string => `${SOURCE}/releases/tag/${tag}`;
export const checksums = (tag: string): string => `${SOURCE}/releases/download/${tag}/SHA256SUMS`;
export const MIRROR = "https://gitlab.com/FantasmaGlad/Bonk";
export const MIRROR_RELEASES = `${MIRROR}/-/releases`;
export const COLLABORATION = "https://docs.bonk-os.app";
export const SECURITY_MAIL = "security@bonk-os.app";
export const COMMANDS_PAGE = "/commands/";
export const PACKAGES = "https://packages.bonk-os.app";
export const OVERLAY = "https://github.com/FantasmaGlad/bonk-overlay";
export const TAP = "https://github.com/FantasmaGlad/homebrew-bonk";
export const CATALOG_SITE = "https://catalog.bonk-os.app";
export const CATALOG_URL = `${CATALOG_SITE}/v2/`;
export const CATALOG_FILE = `${CATALOG_URL}catalog.json`;

export const CATALOG_SIGNATURE = `${CATALOG_FILE}.sig`;
export const SECURITY_POLICY = "https://security.bonk-os.app";
