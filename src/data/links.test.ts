import { describe, expect, it } from "vitest";
import { LINKS, VERIFIED_PHONES } from "./links";
import { SERVICES } from "./services";

describe("official links registry", () => {
  const entries = Object.entries(LINKS);

  it("every link is https with a source and retrieval date", () => {
    for (const [id, l] of entries) {
      expect(l.url, id).toMatch(/^https:\/\//);
      expect(l.sourceUrl, id).toMatch(/^https:\/\//);
      expect(l.retrievedDate, id).toBe("2026-12-17");
      expect(l.title.length, id).toBeGreaterThan(2);
    }
  });

  it("only uses phone numbers confirmed on official pages", () => {
    for (const [id, l] of entries) {
      for (const p of l.phones ?? []) expect(VERIFIED_PHONES, `${id}: ${p.number}`).toContain(p.number);
    }
  });

  it("services link only to registered official links", () => {
    for (const s of SERVICES) expect(LINKS[s.linkId], s.id).toBeDefined();
  });

  it("service ids are unique", () => {
    const ids = SERVICES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
