import { describe, expect, it } from "vitest";
import { LINKS, TRANSITION_SOURCE, VERIFIED_PHONES } from "./links";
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

  it("every entry still awaiting a hand check says why", () => {
    for (const [id, l] of entries) {
      if (l.needsVerification) expect(l.note, id).toMatch(/\S/);
    }
  });

  it("only ActiveMONTGOMERY is still unverified (blocks automated checks)", () => {
    expect(entries.filter(([, l]) => l.needsVerification).map(([id]) => id)).toEqual(["activeMontgomery"]);
  });

  it("does not use legacy County paths that now redirect", () => {
    for (const [id, l] of entries) {
      expect(l.url, id).not.toMatch(/montgomerycountymd\.gov\/(mc311|DPS|hhs|council|rec|rideon|library|bulktrash|potholes|animalservices)(\/|\.html|$)/i);
      expect(l.url, id).not.toMatch(/xtyh-brr2|\/311\/status\.aspx/i);
    }
  });

  it("service summaries only quote verified phone numbers", () => {
    const phone = /\b\d{3}[-.]\d{3}[-.]\d{4}\b/g;
    for (const s of SERVICES) {
      for (const n of s.summary.match(phone) ?? []) expect(VERIFIED_PHONES, `${s.id}: ${n}`).toContain(n);
    }
  });

  it("cites the transition recommendation and labels it as a proposal", () => {
    expect(TRANSITION_SOURCE.url).toMatch(/^https:\/\//);
    expect(TRANSITION_SOURCE.item).toContain("Connected Montgomery");
    expect(TRANSITION_SOURCE.note).toMatch(/not a decision/);
  });
});
