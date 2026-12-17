/** Normalized MC311 service request row (shape the fetch script also produces). */
export type MC311Row = {
  id: string;
  createdDate: string; // YYYY-MM-DD
  closedDate: string | null; // YYYY-MM-DD
  department: string;
  category: string;
  status: string;
  zip: string;
};

export type Bucket = { label: string; count: number };

function countBy(rows: MC311Row[], key: (r: MC311Row) => string): Map<string, number> {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = key(r);
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

/** Request counts per category, largest first (ties alphabetical). */
export function countByCategory(rows: MC311Row[]): Bucket[] {
  return [...countBy(rows, (r) => r.category)]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/** Request counts per month (YYYY-MM), oldest first. */
export function countByMonth(rows: MC311Row[]): Bucket[] {
  return [...countBy(rows, (r) => r.createdDate.slice(0, 7))]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

const DAY = 86_400_000;

export function daysToClose(row: MC311Row): number | null {
  if (!row.closedDate) return null;
  return Math.round((Date.parse(row.closedDate) - Date.parse(row.createdDate)) / DAY);
}

export function medianDaysToClose(rows: MC311Row[], category?: string): number | null {
  const days = rows
    .filter((r) => !category || r.category === category)
    .map(daysToClose)
    .filter((d): d is number => d !== null)
    .sort((a, b) => a - b);
  if (!days.length) return null;
  const mid = Math.floor(days.length / 2);
  return days.length % 2 ? days[mid] : (days[mid - 1] + days[mid]) / 2;
}

export function summarize(rows: MC311Row[]) {
  const closed = rows.filter((r) => r.closedDate !== null).length;
  return { total: rows.length, open: rows.length - closed, closed, medianDaysToClose: medianDaysToClose(rows) };
}

/** Keep the first n buckets; fold the rest into "All other". */
export function topN(buckets: Bucket[], n: number, otherLabel = "All other"): Bucket[] {
  if (buckets.length <= n) return buckets;
  const rest = buckets.slice(n).reduce((s, b) => s + b.count, 0);
  return [...buckets.slice(0, n), { label: otherLabel, count: rest }];
}

export function filterRows(rows: MC311Row[], f: { category?: string; from?: string; to?: string }): MC311Row[] {
  return rows.filter(
    (r) =>
      (!f.category || r.category === f.category) &&
      (!f.from || r.createdDate >= f.from) &&
      (!f.to || r.createdDate <= f.to),
  );
}
