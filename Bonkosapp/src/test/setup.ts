import { vi } from "vitest";
import { supportDialogs } from "./dialog";
import { TEST_KEY } from "./signing";

if (globalThis.HTMLDialogElement) {
  supportDialogs();
}

vi.mock("../data/catalogKeys", () => ({ TRUSTED_KEYS: [TEST_KEY] }));
