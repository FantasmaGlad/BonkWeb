import type { CatalogFilter, SystemSummary } from "../../../types/system";
import { CHOICES, type Choice, type Describe, isChosen, matching, NO_FILTER } from "./filter";

type Counted = ReturnType<typeof matching>[number];
type Counts = { total: number; by: ReadonlyMap<string, number> };

const VALUES: Record<Choice, (system: Counted) => (string | undefined)[]> = {
  category: ({ family }) => family.uses ?? [],
  arch: ({ images }) => images.map((image) => image.arch),
  desktop: ({ images }) => images.map((image) => image.desktop),
  base: ({ family }) => [family.category],
};

export const countsOf = (
  systems: readonly SystemSummary[],
  filter: CatalogFilter,
  describe?: Describe,
): Record<Choice, Counts> => {
  const kept = matching(systems, filter, describe);
  const counted = (choice: Choice): Counts => {
    const others = { ...filter, [choice]: NO_FILTER[choice] };
    const among = isChosen(filter, choice) ? matching(systems, others, describe) : kept;
    const by = new Map<string, number>();
    for (const value of among.flatMap((system) => [...new Set(VALUES[choice](system))])) {
      if (value) {
        by.set(value, (by.get(value) ?? 0) + 1);
      }
    }
    return { total: among.length, by };
  };
  return Object.fromEntries(CHOICES.map((choice) => [choice, counted(choice)])) as Record<
    Choice,
    Counts
  >;
};
