// Pure helpers for scripts/fetch-mc311.mjs (unit-tested in src/lib/mc311-transform.test.ts).
// The real dataset's column names were NOT verifiable from the sandbox, so columns are
// detected by fuzzy header matching. Check the detected mapping the script prints.

const PATTERNS = {
  id: [/request.*(number|id|#)/i, /^sr\b/i, /^id$/i, /number/i],
  created: [/creat.*date/i, /open.*date/i, /date.*creat/i, /^created/i],
  closed: [/clos.*date/i, /date.*clos/i, /resolv.*date/i],
  department: [/department/i, /^dept/i, /agency/i],
  category: [/solution.*topic/i, /topic/i, /solution/i, /category/i, /type/i],
  status: [/status/i],
  zip: [/zip/i, /postal/i],
};

/** @param {string[]} headers */
export function detectColumns(headers) {
  /** @type {Record<string, string | null>} */
  const out = {};
  const used = new Set();
  for (const [key, pats] of Object.entries(PATTERNS)) {
    out[key] = null;
    for (const p of pats) {
      const h = headers.find((x) => !used.has(x) && p.test(x));
      if (h) {
        out[key] = h;
        used.add(h);
        break;
      }
    }
  }
  return out;
}

/** Accepts "MM/DD/YYYY ..." or ISO "YYYY-MM-DD...". Returns YYYY-MM-DD or null. */
export function toISODate(value) {
  if (!value) return null;
  const s = String(value).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
  return null;
}

/** @param {Record<string,string>} raw @param {Record<string,string|null>} cols */
export function normalizeRow(raw, cols) {
  const get = (k) => (cols[k] ? String(raw[cols[k]] ?? "").trim() : "");
  return {
    id: get("id"),
    createdDate: toISODate(get("created")),
    closedDate: toISODate(get("closed")),
    department: get("department") || "Unknown",
    category: get("category") || "Unknown",
    status: get("status") || "Unknown",
    zip: get("zip").slice(0, 5),
  };
}

/** Drop rows without a created date; keep the newest `max` rows (newest first). */
export function trimRows(rows, max) {
  return rows
    .filter((r) => r.createdDate)
    .sort((a, b) => (a.createdDate < b.createdDate ? 1 : a.createdDate > b.createdDate ? -1 : 0))
    .slice(0, max);
}
