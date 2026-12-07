import type { Arch } from "../types/machine";

export type Processor = { arch: Arch; slug: string };

/** `slug` ends the page address: the name the processor is searched by. */
export const PROCESSORS: readonly Processor[] = [
  { arch: "x86_64", slug: "x86_64" },
  { arch: "aarch64", slug: "arm64" },
  { arch: "i686", slug: "x86" },
  { arch: "riscv64", slug: "riscv" },
];
