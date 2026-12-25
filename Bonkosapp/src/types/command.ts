import type { LocalText } from "../i18n/language";

export type CommandRow = { flag: string; text: LocalText };

export type CommandEntry = {
  command: string;
  text: LocalText;
  args: CommandRow[];
  options: CommandRow[];
};

export type CommandSet = { global: CommandRow[]; commands: CommandEntry[] };
