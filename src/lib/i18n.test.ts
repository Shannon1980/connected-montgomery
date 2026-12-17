import { describe, expect, it } from "vitest";
import { DICTIONARY, LANGUAGES, isMachineDrafted, t, type StringKey } from "./i18n";

const keys = Object.keys(DICTIONARY.en) as StringKey[];

describe("i18n dictionary", () => {
  it("offers the seven required languages", () => {
    expect(LANGUAGES.map((l) => l.code)).toEqual(["en", "es", "zh", "fr", "ko", "vi", "am"]);
    expect(LANGUAGES.map((l) => l.nativeName)).toEqual([
      "English",
      "Español",
      "中文",
      "Français",
      "한국어",
      "Tiếng Việt",
      "አማርኛ",
    ]);
  });

  for (const lang of LANGUAGES) {
    it(`${lang.code} has every key, non-empty`, () => {
      const dict = DICTIONARY[lang.code];
      for (const k of keys) {
        expect(dict[k], `${lang.code}.${k}`).toBeTruthy();
      }
    });
    it(`${lang.code} keeps the same {placeholders} as English`, () => {
      const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(",");
      for (const k of keys) {
        expect(ph(DICTIONARY[lang.code][k]), `${lang.code}.${k}`).toBe(ph(DICTIONARY.en[k]));
      }
    });
  }

  it("marks only non-English as machine-drafted", () => {
    expect(isMachineDrafted("en")).toBe(false);
    for (const l of LANGUAGES.filter((l) => l.code !== "en")) expect(isMachineDrafted(l.code)).toBe(true);
  });

  it("translates and interpolates", () => {
    expect(t("en", "nav.home")).toBe("Home");
    expect(t("es", "nav.home")).toBe("Inicio");
    expect(t("en", "pulse.total", { count: 500 })).toContain("500");
  });

  it("falls back to English for an unknown language", () => {
    // @ts-expect-error testing runtime fallback
    expect(t("xx", "nav.home")).toBe("Home");
  });
});
