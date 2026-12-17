import { describe, expect, it } from "vitest";
import { REPORT_CATEGORIES, buildReportSummary, handoffFor, validateReport } from "./report";
import { LINKS } from "@/data/links";

const good = {
  category: "pothole" as const,
  location: "Old Columbia Pike at Sandy Spring Rd",
  description: "Deep pothole in the right lane, about two feet wide.",
  photoName: "pothole.jpg",
};

describe("validateReport", () => {
  it("accepts a complete report", () => {
    const r = validateReport(good);
    expect(r.ok).toBe(true);
  });
  it("flags missing fields with message keys", () => {
    const r = validateReport({ category: "", location: "x", description: "short" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.category).toBe("report.err.category");
      expect(r.errors.location).toBe("report.err.location");
      expect(r.errors.description).toBe("report.err.description");
    }
  });
  it("trims whitespace before validating", () => {
    const r = validateReport({ ...good, location: "    ab   " });
    expect(r.ok).toBe(false);
  });
  it("rejects overly long descriptions", () => {
    const r = validateReport({ ...good, description: "a".repeat(2001) });
    expect(r.ok).toBe(false);
  });
});

describe("handoffFor", () => {
  it("routes each category to an official link", () => {
    const urls = new Set(Object.values(LINKS).map((l) => l.url));
    for (const c of REPORT_CATEGORIES) expect(urls.has(handoffFor(c.id).url)).toBe(true);
  });
  it("routes bulk trash to the bulk trash request", () => {
    expect(handoffFor("bulk-trash")).toBe(LINKS.bulkTrashRequest);
  });
});

describe("buildReportSummary", () => {
  it("produces a readable, ready-to-submit summary", () => {
    const s = buildReportSummary(good, new Date("2026-12-17T15:30:00Z"));
    expect(s).toContain("Pothole or road damage");
    expect(s).toContain("Old Columbia Pike at Sandy Spring Rd");
    expect(s).toContain("Deep pothole");
    expect(s).toContain("pothole.jpg");
    expect(s).toContain("2026-12-17");
  });
  it("omits the photo line when no photo", () => {
    const s = buildReportSummary({ ...good, photoName: undefined }, new Date("2026-12-17T00:00:00Z"));
    expect(s).not.toMatch(/Photo/);
  });
});
