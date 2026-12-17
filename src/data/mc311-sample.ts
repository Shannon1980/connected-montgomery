/**
 * SAMPLE DATA — structured like the County's open "MC311 Service Requests"
 * dataset (data.montgomerycountymd.gov, id xtyh-brr2), but every row here is
 * synthetic and generated deterministically. It does not describe real requests.
 * Run `node scripts/fetch-mc311.mjs` on a machine with internet to use real data.
 */
import type { MC311Row } from "@/lib/mc311";

export const SAMPLE_LABEL = "Sample — structured like the county's open MC311 dataset";

const CATEGORIES: { category: string; department: string; weight: number; medianDays: number }[] = [
  { category: "Trash & recycling", department: "DEP", weight: 22, medianDays: 3 },
  { category: "Roads & potholes", department: "DOT", weight: 16, medianDays: 9 },
  { category: "Streetlights & signals", department: "DOT", weight: 10, medianDays: 12 },
  { category: "Trees", department: "DOT", weight: 9, medianDays: 30 },
  { category: "Housing code", department: "DHCA", weight: 9, medianDays: 21 },
  { category: "Animal services", department: "OAS", weight: 7, medianDays: 4 },
  { category: "Ride On bus", department: "DOT", weight: 7, medianDays: 6 },
  { category: "Permits & inspections", department: "DPS", weight: 8, medianDays: 14 },
  { category: "Snow & ice", department: "DOT", weight: 4, medianDays: 2 },
  { category: "Other", department: "Various", weight: 8, medianDays: 7 },
];

const ZIPS = ["20866", "20904", "20850", "20852", "20874", "20877", "20901", "20902", "20910", "20814", "20817", "20878"];
const MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"];
const DAYS_IN = [30, 31, 31, 30, 31, 30];

/** Small deterministic PRNG (mulberry32). */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function addDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function generateSample(n = 500, seed = 42): MC311Row[] {
  const rand = mulberry32(seed);
  const totalW = CATEGORIES.reduce((s, c) => s + c.weight, 0);
  const rows: MC311Row[] = [];
  for (let i = 0; i < n; i++) {
    let pick = rand() * totalW;
    const cat = CATEGORIES.find((c) => (pick -= c.weight) < 0) ?? CATEGORIES[CATEGORIES.length - 1];
    // Mild growth across the window; snow requests only in November in this sample.
    const mi = Math.min(5, Math.floor(Math.pow(rand(), 0.8) * 6));
    const monthIdx = cat.category === "Snow & ice" ? 5 : mi;
    const day = 1 + Math.floor(rand() * DAYS_IN[monthIdx]);
    const created = `${MONTHS[monthIdx]}-${String(day).padStart(2, "0")}`;
    const isOpen = rand() < 0.12 + (monthIdx === 5 ? 0.25 : 0);
    const spread = Math.max(1, Math.round(cat.medianDays * (0.3 + rand() * 1.4)));
    const closed = isOpen ? null : addDays(created, spread);
    const inProgress = rand() < 0.5;
    rows.push({
      id: `SAMPLE-${String(i + 1).padStart(4, "0")}`,
      createdDate: created,
      closedDate: closed,
      department: cat.department,
      category: cat.category,
      status: isOpen ? (inProgress ? "In Progress" : "Open") : "Closed",
      zip: ZIPS[Math.floor(rand() * ZIPS.length)],
    });
  }
  return rows;
}

export const MC311_SAMPLE: MC311Row[] = generateSample(500, 42);
