import { describe, expect, it } from "vitest";
// The fetch script's pure helpers live next to it so the script can run with plain Node.
import { checkColumns, compareWithPortal, monthsBefore, NO_AREA, normalizeRow, toISODate } from "../../scripts/mc311-transform.mjs";
import { pickDataset } from "@/data/mc311-source";
import live from "@/data/mc311-live.json";
import { DEMO_NOW } from "@/data/sample-content";
import { buildTotals, viewTotals } from "./mc311";

// Field names and titles as the portal published them on 2026-12-17.
const PORTAL_COLUMNS = [
  { fieldName: "sr_num", name: "SR ID" },
  { fieldName: "created", name: "Opened" },
  { fieldName: "closed", name: "Closed" },
  { fieldName: "sr_stat_id", name: "Status" },
  { fieldName: "department", name: "Department" },
  { fieldName: "sr_area", name: "Area" },
  { fieldName: "sr_sub_area", name: "Sub-Area" },
  { fieldName: "faq_ques_text", name: "Attached Solution (Topic)" },
  { fieldName: "last_upd", name: "Changed Date" },
];

describe("mc311 transform (fetch script helpers)", () => {
  it("accepts the real columns and rejects missing or renamed ones", () => {
    expect(() => checkColumns(PORTAL_COLUMNS)).not.toThrow();
    expect(() => checkColumns(PORTAL_COLUMNS.filter((c) => c.fieldName !== "sr_area"))).toThrow(/sr_area/);
    expect(() => checkColumns(PORTAL_COLUMNS.map((c) => (c.fieldName === "created" ? { ...c, name: "Changed" } : c)))).toThrow(/Changed/);
  });

  it("parses portal dates", () => {
    expect(toISODate("2026-07-04T13:02:03.000")).toBe("2026-07-04");
    expect(toISODate("")).toBeNull();
    expect(toISODate("garbage")).toBeNull();
  });

  it("keeps only the fields the screen needs", () => {
    expect(
      normalizeRow({ created: "2026-11-02T09:00:00.000", closed: "", sr_area: "Transit", x_zipcode: "20866" }),
    ).toEqual({ createdDate: "2026-11-02", closedDate: null, category: "Transit" });
    expect(normalizeRow({ created: "2026-11-02T09:00:00.000", closed: "", sr_area: " " }).category).toBe(NO_AREA);
    expect(() => normalizeRow({ created: "", closed: "", sr_area: "Transit" })).toThrow(/opened date/);
  });

  it("finds the first day of an earlier month across a year end", () => {
    expect(monthsBefore("2026-12-16", 6)).toBe("2026-06-01");
    expect(monthsBefore("2026-02-28", 6)).toBe("2025-08-01");
  });

  it("reports every count that differs from the portal's", () => {
    const totals = buildTotals(
      [
        { createdDate: "2026-06-01", closedDate: "2026-06-02", category: "Transit" },
        { createdDate: "2026-07-01", closedDate: null, category: NO_AREA },
      ],
      "2026-06-01",
      "2026-07-31",
    );
    const portal = [
      { m: "2026-06-01T00:00:00.000", sr_area: "Transit", n: "1", closed: "1" },
      { m: "2026-07-01T00:00:00.000", n: "1", closed: "0" },
    ];
    expect(compareWithPortal(totals, portal).differences).toEqual([]);
    expect(compareWithPortal(totals, [{ ...portal[0], n: "2" }, portal[1]]).differences).toEqual([
      "2026-06 Transit: ours 1, portal 2",
    ]);
    expect(compareWithPortal(totals, portal.slice(0, 1)).differences).toHaveLength(1);
  });
});

describe("pickDataset", () => {
  it("falls back to the labeled sample when there are no real totals", () => {
    const d = pickDataset({ generatedAt: null, totals: null });
    expect(d.kind).toBe("sample");
    expect(d.totals.total).toBe(500);
  });
  it("uses real totals when present", () => {
    const totals = buildTotals([{ createdDate: "2026-06-01", closedDate: null, category: "Transit" }], "2026-06-01", "2026-06-30");
    expect(pickDataset({ generatedAt: "2026-12-17T00:00:00Z", totals })).toMatchObject({ kind: "live", totals });
  });
});

describe.skipIf(!live.totals)("committed real totals", () => {
  it("add up, and do not run past the demo's today", () => {
    const { totals } = pickDataset(live);
    const all = viewTotals(totals);
    expect(all.total).toBe(totals.total);
    expect(all.closed).toBe(totals.closed);
    expect(totals.to <= DEMO_NOW.toISOString().slice(0, 10)).toBe(true);
    expect(totals.months[0]).toBe(totals.from.slice(0, 7));
    expect(totals.months.at(-1)).toBe(totals.to.slice(0, 7));
  });
});
