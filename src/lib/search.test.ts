import { describe, expect, it } from "vitest";
import { normalize, searchServices, levenshtein } from "./search";
import { SERVICES } from "@/data/services";

const ids = (q: string, opts?: { category?: string }) =>
  searchServices(q, SERVICES, opts).map((s) => s.id);

describe("normalize", () => {
  it("lowercases, strips punctuation and accents", () => {
    expect(normalize("  Pot-Hole!! Répair ")).toBe("pot hole repair");
  });
});

describe("levenshtein", () => {
  it("computes edit distance", () => {
    expect(levenshtein("recycling", "recyling")).toBe(1);
    expect(levenshtein("", "abc")).toBe(3);
    expect(levenshtein("same", "same")).toBe(0);
  });
});

describe("searchServices", () => {
  it("returns every service in directory order for an empty query", () => {
    expect(ids("")).toEqual(SERVICES.map((s) => s.id));
    expect(ids("   ")).toEqual(SERVICES.map((s) => s.id));
  });

  it("maps 'pothole' to road repair via synonyms", () => {
    expect(ids("pothole")[0]).toBe("pothole-repair");
    expect(ids("potholes")[0]).toBe("pothole-repair");
  });

  it("finds bulk trash pickup", () => {
    expect(ids("bulk trash")[0]).toBe("bulk-trash");
    expect(ids("couch pickup")[0]).toBe("bulk-trash");
  });

  it("finds pet licensing for 'dog license'", () => {
    expect(ids("dog license")[0]).toBe("pet-license");
  });

  it("tolerates small typos", () => {
    expect(ids("recyling day")[0]).toBe("collection-day");
    expect(ids("librery")).toContain("libraries");
  });

  it("is case and accent insensitive", () => {
    expect(ids("BUS")[0]).toBe("ride-on");
    expect(ids("Bús")[0]).toBe("ride-on");
  });

  it("finds crisis support from plain-language words", () => {
    expect(ids("mental health crisis")[0]).toBe("crisis-center");
  });

  it("returns nothing for nonsense", () => {
    expect(ids("zzzqqqxxv")).toEqual([]);
  });

  it("filters by category", () => {
    const res = searchServices("", SERVICES, { category: "trash" });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((s) => s.category === "trash")).toBe(true);
  });

  it("ranks title matches above keyword-only matches", () => {
    const res = ids("permit");
    expect(res[0]).toBe("permits");
  });
});
