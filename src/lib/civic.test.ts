import { describe, expect, it } from "vitest";
import { nextCollectionDate, normalizeAddress, sampleCollectionDay } from "./trash";
import { upcomingMeetings } from "./council";
import { sortAlerts } from "./alerts";
import { SAMPLE_MEETINGS } from "@/data/sample-content";

describe("trash day (sample)", () => {
  it("normalizes addresses", () => {
    expect(normalizeAddress(" 123  Main St. ")).toBe("123 main street");
    expect(normalizeAddress("123 MAIN STREET")).toBe("123 main street");
    expect(normalizeAddress("5 Oak Rd")).toBe("5 oak road");
  });
  it("assigns a stable weekday by street", () => {
    const a = sampleCollectionDay("123 Main St");
    expect(a).toBe(sampleCollectionDay("999 main street"));
    expect(a).toBeGreaterThanOrEqual(1);
    expect(a).toBeLessThanOrEqual(5);
  });
  it("returns null for an empty address", () => {
    expect(sampleCollectionDay("  ")).toBeNull();
  });
  it("computes the next collection date, including today", () => {
    // 2026-12-17 is a Thursday (4)
    const thu = new Date(2026, 11, 17);
    expect(nextCollectionDate(4, thu).getDate()).toBe(17);
    expect(nextCollectionDate(1, thu).getDate()).toBe(21);
    expect(nextCollectionDate(5, thu).getDate()).toBe(18);
  });
});

describe("council meetings", () => {
  it("returns future meetings sorted ascending", () => {
    const now = new Date("2026-12-17T12:00:00-05:00");
    const res = upcomingMeetings(SAMPLE_MEETINGS, now);
    expect(res.length).toBeGreaterThan(0);
    for (const m of res) expect(new Date(m.start).getTime()).toBeGreaterThanOrEqual(now.getTime());
    const times = res.map((m) => new Date(m.start).getTime());
    expect([...times].sort((a, b) => a - b)).toEqual(times);
  });
  it("respects a limit", () => {
    expect(upcomingMeetings(SAMPLE_MEETINGS, new Date("2026-01-01"), 2)).toHaveLength(2);
  });
});

describe("alerts", () => {
  it("sorts by severity then newest first", () => {
    const sorted = sortAlerts([
      { id: "a", severity: "info", title: "", body: "", issued: "2026-12-17T10:00:00Z" },
      { id: "b", severity: "warning", title: "", body: "", issued: "2026-12-16T10:00:00Z" },
      { id: "c", severity: "info", title: "", body: "", issued: "2026-12-17T12:00:00Z" },
      { id: "d", severity: "emergency", title: "", body: "", issued: "2026-12-10T10:00:00Z" },
    ]);
    expect(sorted.map((a) => a.id)).toEqual(["d", "b", "c", "a"]);
  });
});
