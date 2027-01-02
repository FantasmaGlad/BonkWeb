import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18nProvider";
import { DICTIONARIES } from "../../test/app";
import { CommandBlock } from "./CommandBlock";
import { CopyButton } from "./CopyButton";

const { common, market } = DICTIONARIES.en;
const status = () => screen.getByRole("status").textContent;

const shown = (writeText: (() => Promise<void>) | undefined, failed?: string) => {
  vi.stubGlobal("navigator", { clipboard: writeText && { writeText } });
  render(
    <I18nProvider text={DICTIONARIES.en}>
      <CopyButton value="abc" label="Copy the value" {...(failed ? { failed } : {})} />
    </I18nProvider>,
  );
  return screen.getByRole("button");
};
const press = (button: HTMLElement) => act(async () => fireEvent.click(button));

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("says for three seconds that the value is copied, on the button and beside it", async () => {
  const button = shown(async () => undefined);
  expect(status()).toBe("");
  await press(button);
  expect(button.textContent).toBe(common.copied);
  expect(status()).toBe(common.copied);
  act(() => void vi.advanceTimersByTime(2900));
  expect(button.textContent).toBe(common.copied);
  act(() => void vi.advanceTimersByTime(200));
  expect(button.textContent).toBe(common.copy);
  expect(button.getAttribute("aria-label")).toBe("Copy the value");
  expect(status()).toBe("");
});

it("says that the copy is refused, until the next one", async () => {
  const button = shown(() => Promise.reject(new Error("denied")));
  await press(button);
  expect(button.textContent).toBe(common.copy);
  expect(status()).toBe(common.copyFailed);
  act(() => void vi.advanceTimersByTime(10_000));
  expect(status()).toBe(common.copyFailed);
  vi.stubGlobal("navigator", { clipboard: { writeText: async () => undefined } });
  await press(button);
  expect(status()).toBe(common.copied);
});

it("says so too in a browser without a clipboard, with the words of its caller", async () => {
  await press(shown(undefined, market.images.copyFailed));
  expect(status()).toBe(market.images.copyFailed);
});

it("says nothing beside a command that takes the place of the copied one", async () => {
  vi.stubGlobal("navigator", { clipboard: { writeText: async () => undefined } });
  const block = (value: string) => (
    <I18nProvider text={DICTIONARIES.en}>
      <CommandBlock value={value} />
    </I18nProvider>
  );
  const { rerender } = render(block("apt install bonk"));
  await press(screen.getByRole("button"));
  expect(status()).toBe(common.copied);
  rerender(block("dnf install bonk"));
  expect(status()).toBe("");
});
