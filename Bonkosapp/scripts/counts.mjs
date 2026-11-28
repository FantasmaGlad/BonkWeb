export const SCHEMA_VERSION = 1;

const FIELDS = [
  "schema_version",
  "sampled",
  "counted_until",
  "total",
  "raw",
  "github",
  "repositories",
  "channels",
];
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isCount = (value) => Number.isSafeInteger(value) && value >= 0;
const isCountMap = (value) => isObject(value) && Object.values(value).every(isCount);

// The counts branch is served as is under /api/downloads.json: only the expected shape is published.
export function countsErrors(counts) {
  if (!isObject(counts)) return ["not a JSON object"];
  const errors = Object.keys(counts)
    .filter((field) => !FIELDS.includes(field))
    .map((field) => `unknown field ${field}`);
  if (counts.schema_version !== SCHEMA_VERSION)
    errors.push(`schema_version must be ${SCHEMA_VERSION}`);
  if (counts.counted_until !== null && !/^\d{4}-\d{2}-\d{2}$/.test(String(counts.counted_until))) {
    errors.push("counted_until must be YYYY-MM-DD or null");
  }
  for (const field of ["total", "raw", "repositories"]) {
    if (!isCount(counts[field])) errors.push(`${field} must be a count`);
  }
  for (const field of ["github", "channels"]) {
    if (!isCountMap(counts[field])) errors.push(`${field} must map names to counts`);
  }
  if (!Array.isArray(counts.sampled) || !counts.sampled.every((field) => FIELDS.includes(field))) {
    errors.push("sampled must list fields of the counts");
  }
  return errors;
}
