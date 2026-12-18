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

/** The only fields the totals need. */
export type RequestRow = Pick<MC311Row, "createdDate" | "closedDate" | "category">;

/**
 * Precomputed totals: all the Service pulse screen reads. Real data holds about
 * 300,000 requests, so the app ships these totals and never the rows.
 */
export type MC311Totals = {
  from: string; // YYYY-MM-DD, first opened date covered
  to: string; // YYYY-MM-DD, last opened date covered
  months: string[]; // YYYY-MM, oldest first
  total: number;
  closed: number;
  sameDay: number; // closed on the calendar day they were opened
  medianDays: number | null; // closed requests only
  /** Largest first. `counts` lines up with `months`. */
  categories: { label: string; counts: number[]; closed: number; medianDays: number | null }[];
};

export type Bucket = { label: string; count: number };

function countBy(rows: RequestRow[], key: (r: RequestRow) => string): Map<string, number> {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = key(r);
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

/** Request counts per category, largest first (ties alphabetical). */
export function countByCategory(rows: RequestRow[]): Bucket[] {
  return [...countBy(rows, (r) => r.category)]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/** Request counts per month (YYYY-MM), oldest first. */
export function countByMonth(rows: RequestRow[]): Bucket[] {
  return [...countBy(rows, (r) => r.createdDate.slice(0, 7))]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

const DAY = 86_400_000;

export function daysToClose(row: RequestRow): number | null {
  if (!row.closedDate) return null;
  return Math.round((Date.parse(row.closedDate) - Date.parse(row.createdDate)) / DAY);
}

export function medianDaysToClose(rows: RequestRow[], category?: string): number | null {
  const days = rows
    .filter((r) => !category || r.category === category)
    .map(daysToClose)
    .filter((d): d is number => d !== null)
    .sort((a, b) => a - b);
  if (!days.length) return null;
  const mid = Math.floor(days.length / 2);
  return days.length % 2 ? days[mid] : (days[mid - 1] + days[mid]) / 2;
}

export function summarize(rows: RequestRow[]) {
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

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Aggregate rows into the totals the screen shows. `from`/`to` are the dates requested, not just those seen. */
export function buildTotals(rows: RequestRow[], from: string, to: string): MC311Totals {
  const months = countByMonth(rows).map((b) => b.label);
  const byCategory = new Map<string, RequestRow[]>();
  for (const r of rows) {
    const list = byCategory.get(r.category);
    if (list) list.push(r);
    else byCategory.set(r.category, [r]);
  }
  const all = summarize(rows);
  return {
    from,
    to,
    months,
    total: all.total,
    closed: all.closed,
    sameDay: rows.filter((r) => daysToClose(r) === 0).length,
    medianDays: all.medianDaysToClose,
    categories: countByCategory(rows).map(({ label }) => {
      const own = byCategory.get(label) ?? [];
      const counts = new Map(countByMonth(own).map((b) => [b.label, b.count]));
      const s = summarize(own);
      return { label, counts: months.map((m) => counts.get(m) ?? 0), closed: s.closed, medianDays: s.medianDaysToClose };
    }),
  };
}

/** Headline numbers and monthly counts for one category, or for everything. */
export function viewTotals(t: MC311Totals, category?: string) {
  const picked = category ? t.categories.filter((c) => c.label === category) : t.categories;
  const byMonth: Bucket[] = t.months.map((label, i) => ({ label, count: sum(picked.map((c) => c.counts[i])) }));
  const total = sum(byMonth.map((b) => b.count));
  const closed = sum(picked.map((c) => c.closed));
  return { total, closed, open: total - closed, medianDays: category ? (picked[0]?.medianDays ?? null) : t.medianDays, byMonth };
}

export function categoryBuckets(t: MC311Totals): Bucket[] {
  return t.categories.map((c) => ({ label: c.label, count: sum(c.counts) }));
}

/** Months the date range only partly covers, with the dates it does cover. */
export function partialMonths(from: string, to: string): { month: string; from: string; to: string }[] {
  const lastDay = (m: string) => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).toISOString().slice(0, 10);
  return [...new Set([from.slice(0, 7), to.slice(0, 7)])]
    .map((month) => ({
      month,
      from: from > `${month}-01` ? from : `${month}-01`,
      to: to < lastDay(month) ? to : lastDay(month),
    }))
    .filter((p) => p.from !== `${p.month}-01` || p.to !== lastDay(p.month));
}
