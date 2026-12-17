/**
 * SAMPLE trash-day lookup. This does NOT know real collection days — it assigns a
 * stable, made-up weekday per street so the prototype can demonstrate the flow.
 * The real lookup is the County's DEP Collection Day tool (LINKS.collectionDay).
 */

const SUFFIXES: Record<string, string> = {
  st: "street",
  rd: "road",
  ave: "avenue",
  av: "avenue",
  dr: "drive",
  ln: "lane",
  ct: "court",
  pl: "place",
  blvd: "boulevard",
  ter: "terrace",
  cir: "circle",
  pkwy: "parkway",
  pike: "pike",
  way: "way",
};

export function normalizeAddress(address: string): string {
  return address
    .toLowerCase()
    .replace(/[.,#]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => SUFFIXES[w] ?? w)
    .join(" ");
}

/** 1 = Monday … 5 = Friday, or null for an empty address. Keyed on the street, not the house number. */
export function sampleCollectionDay(address: string): number | null {
  const norm = normalizeAddress(address);
  if (!norm) return null;
  const street = norm.replace(/^\d+[a-z]?\s+/, "");
  let h = 0;
  for (const ch of street) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (h % 5) + 1;
}

/** Next date (today included) that falls on the given weekday (0=Sun … 6=Sat). */
export function nextCollectionDate(weekday: number, from: Date): Date {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const delta = (weekday - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + delta);
  return d;
}
