import { expect, it } from "vitest";
import { UBUNTU_FIREFOX } from "../../test/fixtures";
import { detect } from "./detect";

it("reads the system and processor without inventing the distribution", () => {
  const chrome = "Mozilla/5.0 (X11; Linux aarch64) AppleWebKit/537.36 Chrome/140 Safari/537.36";
  expect(detect(chrome, "Linux aarch64")).toEqual({
    os: "linux",
    arch: "aarch64",
    distro: undefined,
  });
  expect(detect(UBUNTU_FIREFOX, "Linux x86_64").distro).toBe("debian");
  const windows = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
  expect(detect(windows, "Win32").arch).toBe("x86_64");
  expect(detect(windows, "Win32", { architecture: "arm", bitness: "64" }).arch).toBe("aarch64");
  expect(
    detect("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel").arch,
  ).toBeUndefined();
  expect(detect("Mozilla/5.0 (Linux; Android 15; Pixel 9)", "Linux aarch64").os).toBe("android");
  expect(detect("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)", "iPhone").os).toBe("other");
  expect(detect("Mozilla/5.0 (X11; CrOS x86_64 16000.0.0)", "Linux x86_64").os).toBe("other");
});
