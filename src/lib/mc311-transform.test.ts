import { describe, expect, it } from "vitest";
// The fetch script's pure helpers live next to it so the script can run with plain Node.
import { detectColumns, normalizeRow, toISODate, trimRows } from "../../scripts/mc311-transform.mjs";
import { pickDataset } from "@/data/mc311-source";
import { MC311_SAMPLE } from "@/data/mc311-sample";

describe("mc311 transform (fetch script helpers)", () => {
  const headers = ["Service Request Number", "Created Date", "Close Date", "Department", "Solution Topic", "Status", "Zip Code"];

  it("detects columns by fuzzy header names", () => {
    expect(detectColumns(headers)).toEqual({
      id: "Service Request Number",
      created: "Created Date",
      closed: "Close Date",
      department: "Department",
      category: "Solution Topic",
      status: "Status",
      zip: "Zip Code",
    });
  });

  it("parses US and ISO dates", () => {
    expect(toISODate("07/04/2026 01:02:03 PM")).toBe("2026-07-04");
    expect(toISODate("2026-07-04T13:02:03.000")).toBe("2026-07-04");
    expect(toISODate("")).toBeNull();
    expect(toISODate("garbage")).toBeNull();
  });

  it("normalizes a raw CSV row", () => {
    const cols = detectColumns(headers);
    const row = normalizeRow(
      {
        "Service Request Number": "SR-1",
        "Created Date": "11/02/2026 09:00:00 AM",
        "Close Date": "",
        Department: "DOT",
        "Solution Topic": "Pothole",
        Status: "In Progress",
        "Zip Code": "20866-1234",
      },
      cols,
    );
    expect(row).toEqual({
      id: "SR-1",
      createdDate: "2026-11-02",
      closedDate: null,
      department: "DOT",
      category: "Pothole",
      status: "In Progress",
      zip: "20866",
    });
  });

  it("drops rows without a created date and keeps the newest N", () => {
    const rows = [
      { id: "a", createdDate: "2026-01-01" },
      { id: "b", createdDate: "2026-03-01" },
      { id: "c", createdDate: "2026-02-01" },
      { id: "d", createdDate: null },
    ];
    expect(trimRows(rows, 2).map((r: { id: string }) => r.id)).toEqual(["b", "c"]);
  });
});

describe("pickDataset", () => {
  it("uses the sample when no live data is present", () => {
    const d = pickDataset({ generatedAt: null, rows: [] }, MC311_SAMPLE);
    expect(d.kind).toBe("sample");
    expect(d.rows).toBe(MC311_SAMPLE);
  });
  it("uses live data when present", () => {
    const live = { generatedAt: "2026-12-17T00:00:00Z", rows: MC311_SAMPLE.slice(0, 3) };
    const d = pickDataset(live, MC311_SAMPLE);
    expect(d.kind).toBe("live");
    expect(d.rows).toHaveLength(3);
  });
});
