import { vi } from "vitest";
import { TEST_KEY } from "./signing";

vi.mock("../data/catalogKeys", () => ({ TRUSTED_KEYS: [TEST_KEY] }));
