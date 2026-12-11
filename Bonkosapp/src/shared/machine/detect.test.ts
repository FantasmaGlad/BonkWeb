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
  const riscv = "Mozilla/5.0 (X11; Linux riscv64; rv:140.0) Gecko/20100101 Firefox/140.0";
  expect(detect(riscv, "Linux riscv64").arch).toBe("riscv64");
  const windows = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
  expect(detect(windows, "Win32").arch).toBe("x86_64");
  expect(detect(windows, "Win32", { architecture: "arm", bitness: "64" }).arch).toBe("aarch64");
  expect(
    detect("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel").arch,
  ).toBeUndefined();
  expect(detect("Mozilla/5.0 (Linux; Android 15; Pixel 9)", "Linux aarch64").os).toBe("android");
  expect(detect("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)", "iPhone").os).toBe("other");
  expect(detect("Mozilla/5.0 (X11; CrOS x86_64 16000.0.0)", "Linux x86_64").os).toBe("other");
  const freebsd = "Mozilla/5.0 (X11; FreeBSD amd64; rv:140.0) Gecko/20100101 Firefox/140.0";
  expect(detect(freebsd, "FreeBSD amd64")).toEqual({
    os: "freebsd",
    arch: "x86_64",
    distro: undefined,
  });
  expect(detect(freebsd.replace("amd64", "i386"), "FreeBSD i386").arch).toBe("i686");
});

it("sees a tablet asking for the desktop site through its touch-only screen", () => {
  const desktopChrome =
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36";
  const lyingHints = { architecture: "x86", bitness: "64" };
  expect(detect(desktopChrome, "Linux x86_64", lyingHints, true)).toEqual({
    os: "android",
    arch: undefined,
    distro: undefined,
  });
  expect(detect(desktopChrome, "Linux x86_64", lyingHints, false).os).toBe("linux");
  const ipad =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15";
  expect(detect(ipad, "MacIntel", {}, true).os).toBe("other");
  const windowsTablet = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
  expect(detect(windowsTablet, "Win32", {}, true).os).toBe("windows");
});

it("reads a 64-bit ARM processor behind a 32-bit Android browser", () => {
  const phone =
    "Mozilla/5.0 (Linux; Android 14; K) AppleWebKit/537.36 Chrome/140 Mobile Safari/537.36";
  expect(detect(phone, "Linux armv8l", { architecture: "", bitness: "" }, true).arch).toBe(
    "aarch64",
  );
  expect(detect(phone, "Linux aarch64", {}, true)).toEqual({
    os: "android",
    arch: "aarch64",
    distro: undefined,
  });
});
