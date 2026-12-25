import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { open, prepareAppTests } from "../../../test/app";

prepareAppTests();

it("keeps the name of a system in its own order in right-to-left text", () => {
  open("/ar/install/");
  const names = within(screen.getByRole("main")).getAllByText("Windows 10+", {
    selector: "strong, strong *",
  });
  expect(names.map((name) => name.tagName)).toEqual(names.map(() => "BDI"));
});
