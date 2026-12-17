import { describe, expect, it } from "vitest";
import {
  countByCategory,
  countByMonth,
  daysToClose,
  filterRows,
  medianDaysToClose,
  summarize,
  topN,
  type MC311Row,
} from "./mc311";
import { MC311_SAMPLE, generateSample } from "@/data/mc311-sample";

const rows: MC311Row[] = [
  { id: "1", createdDate: "2026-06-01", closedDate: "2026-06-03", department: "DOT", category: "Roads & potholes", status: "Closed", zip: "20866" },
  { id: "2", createdDate: "2026-06-15", closedDate: null, department: "DOT", category: "Roads & potholes", status: "Open", zip: "20904" },
  { id: "3", createdDate: "2026-07-02", closedDate: "2026-07-12", department: "DEP", category: "Trash & recycling", status: "Closed", zip: "20866" },
  { id: "4", createdDate: "2026-07-20", closedDate: "2026-07-21", department: "DEP", category: "Trash & recycling", status: "Closed", zip: "20850" },
  { id: "5", createdDate: "2026-08-05", closedDate: "2026-08-09", department: "OAS", category: "Animal services", status: "Closed", zip: "20850" },
];

describe("countByCategory", () => {
  it("counts and sorts desc, ties alphabetical", () => {
    expect(countByCategory(rows)).toEqual([
      { label: "Roads & potholes", count: 2 },
      { label: "Trash & recycling", count: 2 },
      { label: "Animal services", count: 1 },
    ]);
  });
  it("handles empty input", () => {
    expect(countByCategory([])).toEqual([]);
  });
});

describe("countByMonth", () => {
  it("groups by YYYY-MM ascending", () => {
    expect(countByMonth(rows)).toEqual([
      { label: "2026-06", count: 2 },
      { label: "2026-07", count: 2 },
      { label: "2026-08", count: 1 },
    ]);
  });
});

describe("daysToClose / medianDaysToClose", () => {
  it("returns whole days, null when open", () => {
    expect(daysToClose(rows[0])).toBe(2);
    expect(daysToClose(rows[1])).toBeNull();
  });
  it("median over closed rows (even count averages middle pair)", () => {
    // closed: 2, 10, 1, 4 -> sorted 1,2,4,10 -> (2+4)/2 = 3
    expect(medianDaysToClose(rows)).toBe(3);
  });
  it("median for one category", () => {
    expect(medianDaysToClose(rows, "Trash & recycling")).toBe(5.5);
  });
  it("null when nothing closed", () => {
    expect(medianDaysToClose([rows[1]])).toBeNull();
  });
});

describe("summarize", () => {
  it("totals open/closed", () => {
    expect(summarize(rows)).toEqual({ total: 5, open: 1, closed: 4, medianDaysToClose: 3 });
  });
});

describe("topN", () => {
  it("keeps the top n and folds the rest into 'All other'", () => {
    const res = topN(countByCategory(rows), 1);
    expect(res).toEqual([
      { label: "Roads & potholes", count: 2 },
      { label: "All other", count: 3 },
    ]);
  });
  it("does not add 'All other' when nothing is folded", () => {
    expect(topN(countByCategory(rows), 5)).toHaveLength(3);
  });
});

describe("filterRows", () => {
  it("filters by category and inclusive date range", () => {
    expect(filterRows(rows, { category: "Trash & recycling" }).map((r) => r.id)).toEqual(["3", "4"]);
    expect(filterRows(rows, { from: "2026-06-15", to: "2026-07-20" }).map((r) => r.id)).toEqual(["2", "3", "4"]);
  });
});

describe("sample dataset", () => {
  it("has ~500 rows and is deterministic", () => {
    expect(MC311_SAMPLE).toHaveLength(500);
    expect(generateSample(500, 42)).toEqual(generateSample(500, 42));
  });
  it("rows are well formed", () => {
    for (const r of MC311_SAMPLE) {
      expect(r.createdDate).toMatch(/^2026-(0[6-9]|1[01])-\d{2}$/);
      if (r.closedDate) expect(r.closedDate >= r.createdDate).toBe(true);
      expect(r.status === "Closed").toBe(r.closedDate !== null);
      expect(r.zip).toMatch(/^20\d{3}$/);
    }
  });
  it("spans several categories and six months", () => {
    expect(countByCategory(MC311_SAMPLE).length).toBeGreaterThanOrEqual(8);
    expect(countByMonth(MC311_SAMPLE)).toHaveLength(6);
  });
});
