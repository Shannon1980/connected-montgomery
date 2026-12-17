import { describe, expect, it } from "vitest";
import { DEFAULT_PREFS, TEXT_SCALES, parsePrefs, stepTextScale } from "./prefs";

describe("parsePrefs", () => {
  it("returns defaults for garbage", () => {
    expect(parsePrefs(null)).toEqual(DEFAULT_PREFS);
    expect(parsePrefs("not json")).toEqual(DEFAULT_PREFS);
    expect(parsePrefs('{"lang":"klingon"}')).toEqual(DEFAULT_PREFS);
  });
  it("accepts valid stored prefs", () => {
    expect(parsePrefs(JSON.stringify({ lang: "ko", textScale: 1.3, highContrast: true }))).toEqual({
      lang: "ko",
      textScale: 1.3,
      highContrast: true,
    });
  });
  it("fills missing fields with defaults", () => {
    expect(parsePrefs('{"lang":"am"}')).toEqual({ ...DEFAULT_PREFS, lang: "am" });
  });
});

describe("stepTextScale", () => {
  it("steps up and down within bounds", () => {
    expect(stepTextScale(1, 1)).toBe(TEXT_SCALES[1]);
    expect(stepTextScale(TEXT_SCALES[TEXT_SCALES.length - 1], 1)).toBe(TEXT_SCALES[TEXT_SCALES.length - 1]);
    expect(stepTextScale(1, -1)).toBe(1);
  });
});
