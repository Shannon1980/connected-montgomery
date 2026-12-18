// Pure helpers for scripts/fetch-mc311.mjs (unit-tested in src/lib/mc311-transform.test.ts).

/** Portal API field → the column title the County publishes for it. Checked before every fetch. */
export const FIELDS = {
  created: "Opened",
  closed: "Closed",
  sr_area: "Area",
};

export const NO_AREA = "No area listed";

/**
 * Throws if the portal renamed or dropped a field we read, so we never chart the wrong column.
 * @param {{ fieldName: string, name: string }[]} columns from /api/views/<id>.json
 */
export function checkColumns(columns) {
  for (const [field, title] of Object.entries(FIELDS)) {
    const found = columns.find((c) => c.fieldName === field);
    if (!found) throw new Error(`The portal no longer has the field "${field}" (${title}).`);
    if (found.name !== title) throw new Error(`Field "${field}" is now titled "${found.name}", expected "${title}".`);
  }
}

/** Accepts ISO "YYYY-MM-DD...". Returns YYYY-MM-DD or null. */
export function toISODate(value) {
  const m = String(value ?? "").trim().match(/^\d{4}-\d{2}-\d{2}/);
  return m ? m[0] : null;
}

/** @param {Record<string,string>} raw one CSV row keyed by API field */
export function normalizeRow(raw) {
  const createdDate = toISODate(raw.created);
  if (!createdDate) throw new Error(`Row without a readable opened date: ${JSON.stringify(raw.created)}`);
  return { createdDate, closedDate: toISODate(raw.closed), category: (raw.sr_area ?? "").trim() || NO_AREA };
}

/** First day of the month `n` months before the month of `iso`. */
export function monthsBefore(iso, n) {
  return new Date(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1 - n, 1)).toISOString().slice(0, 10);
}

/**
 * Compare our totals with the portal's own grouped counts, cell by cell.
 * @param {{ months: string[], categories: { label: string, counts: number[], closed: number }[] }} totals
 * @param {{ m: string, sr_area?: string, n: string, closed: string }[]} portal
 * @returns {{ cells: number, differences: string[] }}
 */
export function compareWithPortal(totals, portal) {
  const ours = new Map();
  for (const c of totals.categories) {
    totals.months.forEach((m, i) => c.counts[i] && ours.set(`${m} ${c.label}`, c.counts[i]));
    ours.set(`closed ${c.label}`, c.closed);
  }
  const theirs = new Map();
  for (const r of portal) {
    const label = (r.sr_area ?? "").trim() || NO_AREA;
    for (const [key, n] of [[`${r.m.slice(0, 7)} ${label}`, r.n], [`closed ${label}`, r.closed]]) {
      theirs.set(key, (theirs.get(key) ?? 0) + Number(n));
    }
  }
  const keys = new Set([...ours.keys(), ...theirs.keys()]);
  const differences = [...keys]
    .filter((k) => (ours.get(k) ?? 0) !== (theirs.get(k) ?? 0))
    .map((k) => `${k}: ours ${ours.get(k) ?? 0}, portal ${theirs.get(k) ?? 0}`);
  return { cells: keys.size, differences };
}
