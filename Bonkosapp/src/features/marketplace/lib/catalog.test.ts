import { describe, expect, it } from "vitest";
import { figuresOf, recentReleases, summarize, summaryOf } from "../../../shared/catalog/summary";
import { CATALOG, image } from "../../../test/fixtures";
import type { CatalogFilter } from "../../../types/system";
import {
  filterFromParams,
  filterSystems,
  mediaOf,
  NO_FILTER,
  paramsOfFilter,
  splitByRam,
} from "./filter";
import { choicesFor, defaultImage, editionKey, reselect } from "./selection";
import { editionBeyond, firstVariant, groupOf, variantsOf } from "./variants";

const ALL = summarize(CATALOG);
const ids = (filter: Partial<CatalogFilter>) =>
  filterSystems(ALL, { ...NO_FILTER, ...filter }).map((system) => system.family.id);
const ubuntu = ALL.find((system) => system.family.id === "ubuntu");
const images = ubuntu?.images ?? [];
const named = (id: string) => {
  const found = images.find((candidate) => candidate.id === id);
  if (!found) {
    throw new Error(id);
  }
  return found;
};

describe("summary", () => {
  it("counts only listed systems and their images", () => {
    const counted = figuresOf(
      summarize({
        ...CATALOG,
        families: [...CATALOG.families, { id: "empty", name: "Empty", icon: "", category: "" }],
        images: [...CATALOG.images, image("orphan", "unknown", "1.0")],
      }),
    );
    expect(counted).toEqual(figuresOf(ALL));
    expect(counted.systems).toBe(ALL.length);
  });

  it("summarizes each system by its latest maintained release, sorted by name", () => {
    expect(ALL.map((system) => system.family.id)).toEqual(["fedora", "haiku", "tails", "ubuntu"]);
    expect(ubuntu?.latest.id).toBe("u26");
    expect(ubuntu?.architectures).toEqual(["aarch64", "x86_64"]);
    expect(ubuntu?.memory).toEqual({ value: 6144, source: "https://ubuntu.example/desktop" });
  });

  it("gives the drive needed: the image's, or the one the publisher asks for", () => {
    expect(ubuntu?.driveGb).toBe(2);
    expect(ALL.find((system) => system.family.id === "tails")?.driveGb).toBe(8);
  });
});

describe("latest releases", () => {
  it("gives one release per system, newest first, never an end-of-life version", () => {
    const dated = summarize({
      families: CATALOG.families,
      images: CATALOG.images.map((image) =>
        image.id === "u24" ? { ...image, released: "2026-09-09" } : image,
      ),
    });
    const recent = recentReleases(dated, 2);
    expect(recent.map((system) => system.latest.id)).toEqual(["u24", "f44"]);
    expect(recentReleases(dated, 9).length).toBe(4);
  });
});

describe("filters", () => {
  it("groups by the uses the catalog gives each family", () => {
    expect(ids({ category: "office" })).toEqual(["fedora", "ubuntu"]);
    expect(ids({ category: "server" })).toEqual(["ubuntu"]);
    expect(ids({ category: "privacy" })).toEqual(["tails"]);
    expect(ids({ category: "exotic" })).toEqual(["haiku"]);
    expect(ids({ category: "gaming" })).toEqual([]);
    expect(ids({ base: "debian" })).toEqual(["tails"]);
    expect(ids({ category: "office", base: "fedora" })).toEqual(["fedora"]);
  });

  it("takes the lowest memory among variants, the image's before the system's", () => {
    const tails = CATALOG.families.find((family) => family.id === "tails");
    const light = { ...named("u26srv"), ram_mb: 1024, ram_source: "https://x.example/light" };
    expect(tails && summaryOf(tails, [named("u24"), light])?.memory?.value).toBe(1024);
    expect(tails && summaryOf(tails, [named("u24")])?.memory?.value).toBe(3072);
  });

  it("searches ignoring accents and case, also in editions and the description", () => {
    expect(ids({ query: "KUBUNTU" })).toEqual(["ubuntu"]);
    expect(ids({ query: "workstation" })).toEqual(["fedora"]);
    expect(ids({ query: "nothing" })).toEqual([]);
    const described = filterSystems(ALL, { ...NO_FILTER, query: "systeme live" }, (id) =>
      id === "tails" ? "Système live" : "",
    );
    expect(described.map((system) => system.family.id)).toEqual(["tails"]);
  });

  it("filters by processor, memory and drive, without promising what the publisher does not say", () => {
    expect(ids({ arch: "aarch64" })).toEqual(["ubuntu"]);
    expect(ids({ ramMb: 4096 })).toEqual(["fedora", "haiku", "tails"]);
    expect(ids({ ramMb: 8192 })).toEqual(["fedora", "haiku", "tails", "ubuntu"]);
    expect(ids({ driveGb: 4 })).toEqual(["fedora", "haiku", "ubuntu"]);
    const small = filterSystems(ALL, { ...NO_FILTER, driveGb: 4 });
    expect(small.find((system) => system.family.id === "ubuntu")?.latest.id).toBe("u26arm");
  });

  it("sets apart, without hiding them, systems whose publisher does not state the memory", () => {
    const filter = { ...NO_FILTER, ramMb: 4096 };
    const { fitting, unstated } = splitByRam(filterSystems(ALL, filter), filter);
    expect(fitting.map((system) => system.family.id)).toEqual(["tails"]);
    expect(unstated.map((system) => system.family.id)).toEqual(["fedora", "haiku"]);
    expect(splitByRam(ALL, NO_FILTER).unstated).toEqual([]);
  });

  it("reads and writes the state in the address", () => {
    const params = new URLSearchParams(
      "q=pro&category=server&base=debian&arch=aarch64&ram=2048&drive=8",
    );
    const filter = filterFromParams(params);
    expect(filter).toEqual({
      query: "pro",
      category: "server",
      base: "debian",
      arch: "aarch64",
      ramMb: 2048,
      driveGb: 8,
      desktop: "",
      media: "",
    });
    expect(paramsOfFilter(filter)).toEqual({
      q: "pro",
      category: "server",
      base: "debian",
      arch: "aarch64",
      ram: "2048",
      drive: "8",
    });
    expect(filterFromParams(new URLSearchParams("category=&ram=x"))).toEqual(NO_FILTER);
  });
});

describe("edition, architecture, version cascade", () => {
  it("starts from the latest writable image, for the requested processor if it exists", () => {
    expect(defaultImage(images, undefined)?.id).toBe("u26");
    expect(defaultImage(images, "aarch64")?.id).toBe("u26arm");
    expect(defaultImage(images, "riscv64")?.id).toBe("u26");
  });

  it("offers at each step only what exists for the previous ones", () => {
    const choices = choicesFor(images, named("u26"));
    expect(choices.editions.map(editionKey)).toEqual([
      "Ubuntu|desktop",
      "Ubuntu|server",
      "Kubuntu|",
    ]);
    expect(choices.architectures).toEqual(["aarch64", "x86_64"]);
    expect(choices.versions.map((candidate) => candidate.id)).toEqual(["u26", "u24", "u20"]);
    expect(choicesFor(images, named("k26")).architectures).toEqual(["x86_64"]);
  });

  it("offers first an edition that Bonk can write", () => {
    const dvd = { ...named("u26srv"), id: "dvd", edition: "dvd", usb_boot: false };
    const live = { ...named("u26"), id: "live", edition: "live" };
    expect(choicesFor([dvd, live], dvd).editions.map((image) => image.id)).toEqual(["live", "dvd"]);
    const family = ubuntu?.family;
    expect(family && summaryOf(family, [dvd, live])?.latest.id).toBe("live");
  });

  it("keeps the version when the processor changes, else falls back to the newest", () => {
    expect(reselect(images, named("u26"), { arch: "aarch64" }).id).toBe("u26arm");
    expect(reselect(images, named("u24"), { arch: "aarch64" }).id).toBe("u26arm");
    expect(reselect(images, named("u26arm"), { edition: "Kubuntu|" }).id).toBe("k26");
    expect(reselect(images, named("u24"), { edition: "Ubuntu|server" }).id).toBe("u26srv");
  });
});

describe("variants", () => {
  const family = { id: "debian", name: "Debian", icon: "icons/debian.png" };
  const debian = [
    image("netinst", "debian", "13", { name: "Debian", edition: "netinst", desktop: "choice" }),
    image("xfce", "debian", "13", { name: "Debian", edition: "live xfce", desktop: "xfce" }),
    image("cd", "debian", "13", {
      name: "Debian",
      edition: "cd",
      desktop: "xfce",
      usb_boot: false,
    }),
    image("srv", "debian", "13", { name: "Debian", edition: "standard", desktop: "none" }),
    image("pi", "debian", "13", { name: "Debian", edition: "pi", media: "sd", ram_mb: 512 }),
  ];
  const first = debian[0] ?? named("u26");

  it("orders variants by group, desktops first and CDs last", () => {
    const variants = variantsOf(family, debian, first);
    expect(variants.map((variant) => [variant.image.id, variant.group])).toEqual([
      ["xfce", "desktop"],
      ["netinst", "choice"],
      ["srv", "headless"],
      ["pi", "boards"],
      ["cd", "elsewhere"],
    ]);
  });

  it("gives each variant the memory of its image, else the system's", () => {
    const stated = { ...family, ram_mb: 1024, ram_source: "https://debian.example/" };
    const memory = Object.fromEntries(
      variantsOf(stated, debian, first).map((variant) => [variant.image.id, variant.memory?.value]),
    );
    expect(memory.pi).toBeUndefined();
    expect(memory.xfce).toBe(1024);
  });

  it("keeps apart an image whose desktop the catalog does not state", () => {
    expect(groupOf(named("u26"))).toBe("unstated");
  });

  it("groups an image by what it starts from, before its desktop", () => {
    const optical = {
      ...named("u26"),
      desktop: "none",
      media: "optical",
      usb_boot: false,
    } as const;
    expect(groupOf({ ...optical, hybrid: true })).toBe("headless");
    expect(groupOf({ ...optical, vault: true })).toBe("vault");
    expect(groupOf(optical)).toBe("elsewhere");
  });
});

describe("variant offered first", () => {
  it("offers the first writable desktop, not the DVD or the installer", () => {
    const family = { id: "debian", name: "Debian", icon: "icons/debian.png" };
    const debian = [
      image("dvd", "debian", "13", { name: "Debian", edition: "DVD", desktop: "choice" }),
      image("cinnamon", "debian", "13", { name: "Debian", edition: "c", desktop: "cinnamon" }),
      image("gnome", "debian", "13", { name: "Debian", edition: "g", desktop: "gnome" }),
    ];
    expect(firstVariant(family, debian, "x86_64")?.id).toBe("gnome");
    const first = debian[0] ?? named("u26");
    expect(variantsOf(family, debian, first).map((variant) => variant.image.id)).toEqual([
      "gnome",
      "cinnamon",
      "dvd",
    ]);
  });
});

describe("edition name", () => {
  it("keeps only what the publisher's name adds to the desktop", () => {
    expect(editionBeyond("live xfce", "xfce")).toBeUndefined();
    expect(editionBeyond("steam gaming mode gnome", "gnome")).toBe("steam gaming mode");
    expect(editionBeyond("nvidia", "kde")).toBe("nvidia");
  });
});

describe("desktop, medium and archives", () => {
  const family = { id: "debian", name: "Debian", icon: "icons/debian.png" };
  const debian = [
    image("xfce", "debian", "13", { name: "Debian", edition: "live xfce", desktop: "xfce" }),
    image("gnome", "debian", "13", { name: "Debian", edition: "live gnome", desktop: "gnome" }),
    image("pi", "debian", "13", { name: "Debian", edition: "pi", desktop: "none", media: "sd" }),
    image("old", "debian", "9", {
      name: "Debian",
      edition: "live xfce",
      desktop: "xfce",
      channel: "archive",
    }),
  ];
  const summary = summaryOf(family, debian);
  const all = summary ? [summary] : [];
  const kept = (filter: Partial<CatalogFilter>) =>
    filterSystems(all, { ...NO_FILTER, ...filter }).flatMap((system) =>
      system.images.map((candidate) => candidate.id),
    );

  it("keeps only images of the requested desktop or medium", () => {
    expect(kept({ desktop: "xfce" })).toEqual(["xfce", "old"]);
    expect(kept({ media: "sd" })).toEqual(["pi"]);
    expect(kept({ desktop: "kde" })).toEqual([]);
  });

  it("never presents an archive as the system's version", () => {
    expect(
      summaryOf(family, [debian[3] ?? named("u26"), debian[0] ?? named("u26")])?.latest.id,
    ).toBe("xfce");
  });

  it("infers the medium from a catalog that does not give it", () => {
    expect(mediaOf(named("u26"))).toBe("usb");
    expect(mediaOf({ ...named("u26"), usb_boot: false })).toBe("optical");
  });

  it("files under the USB drive an image Bonk starts from one, hybrid or in a vault", () => {
    const optical = { ...named("u26"), media: "optical", usb_boot: false } as const;
    expect(mediaOf(optical)).toBe("optical");
    expect(mediaOf({ ...optical, hybrid: true })).toBe("usb");
    expect(mediaOf({ ...optical, vault: true })).toBe("usb");
  });
});
