export const commandsPageErrors = (
  files: readonly string[],
  page: string,
  version: string,
): string[] => {
  const errors: string[] = [];
  if (files.length !== 1 || files[0] !== "index.html") {
    errors.push(`expected index.html alone, found ${files.join(", ") || "nothing"}`);
  }
  if (!page.includes(`as printed by Bonk ${version}:`))
    errors.push(`not printed by Bonk ${version}`);
  if (/<script/i.test(page)) errors.push("contains <script");
  if (/<style/i.test(page)) errors.push("contains <style");
  return errors;
};
