import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

export const COMMANDS_DIR = "commands-data";
export const COMMANDS_DATA = "commands.json";
const MAX_BYTES = 1024 * 1024;
const NAME = /^[a-z0-9][a-z0-9-]*$/;
const CODE = /^E\d{4}$/;

const isText = (value) => typeof value === "string" && value.length > 0;
const isRecord = (value, keys) =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value) &&
  Object.keys(value).sort().join() === [...keys].sort().join();

const commandErrors = (command, index) => {
  const at = `commands[${index}]`;
  if (!isRecord(command, ["path", "help"])) return [`${at}: expected path and help only`];
  const names = Array.isArray(command.path) ? command.path : [null];
  const errors = [];
  if (!names.every((name) => typeof name === "string" && NAME.test(name))) {
    errors.push(`${at}.path: expected a list of lowercase command names`);
  }
  if (index === 0 && names.length !== 0) errors.push(`${at}.path: expected the root command`);
  if (!isText(command.help)) errors.push(`${at}.help: expected text`);
  return errors;
};

const codeErrors = (entry, index) => {
  const at = `errors[${index}]`;
  const fields = ["code", "exit_code", "title", "causes", "remedy"];
  if (!isRecord(entry, fields)) return [`${at}: expected ${fields.join(", ")} only`];
  const errors = [];
  if (!isText(entry.code) || !CODE.test(entry.code))
    errors.push(`${at}.code: expected E and four digits`);
  if (!Number.isInteger(entry.exit_code) || entry.exit_code < 0 || entry.exit_code > 255) {
    errors.push(`${at}.exit_code: expected an exit status from 0 to 255`);
  }
  if (!isText(entry.title) || !isText(entry.remedy))
    errors.push(`${at}: expected a title and a remedy`);
  if (!Array.isArray(entry.causes) || !entry.causes.every(isText)) {
    errors.push(`${at}.causes: expected a list of texts`);
  }
  return errors;
};

const listErrors = (list, name, check) =>
  Array.isArray(list) && list.length > 0
    ? list.flatMap(check)
    : [`${name}: expected a non-empty list`];

export function commandsDataErrors(data, version) {
  if (!isRecord(data, ["version", "commands", "errors"])) {
    return ["expected version, commands and errors only"];
  }
  return [
    ...(data.version === version ? [] : [`version: expected the verified release ${version}`]),
    ...listErrors(data.commands, "commands", commandErrors),
    ...listErrors(data.errors, "errors", codeErrors),
  ];
}

export function readCommandsData(dir, version) {
  const files = readdirSync(dir);
  if (files.length !== 1 || files[0] !== COMMANDS_DATA) {
    throw new Error(
      `${dir}: expected ${COMMANDS_DATA} alone, found ${files.join(", ") || "nothing"}`,
    );
  }
  const file = join(dir, COMMANDS_DATA);
  const stat = statSync(file);
  if (!stat.isFile() || stat.size > MAX_BYTES) {
    throw new Error(`${file}: expected a file of at most ${MAX_BYTES} bytes`);
  }
  const data = JSON.parse(readFileSync(file, "utf8"));
  const errors = commandsDataErrors(data, version);
  if (errors.length > 0) throw new Error(`${file}: ${errors.join("; ")}`);
  return data;
}
