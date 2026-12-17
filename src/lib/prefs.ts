import { z } from "zod";
import { LANGUAGE_CODES, type LangCode } from "./i18n";

export const TEXT_SCALES = [1, 1.15, 1.3, 1.5] as const;
export type TextScale = (typeof TEXT_SCALES)[number];

export type Prefs = { lang: LangCode; textScale: TextScale; highContrast: boolean };

export const DEFAULT_PREFS: Prefs = { lang: "en", textScale: 1, highContrast: false };

const schema = z.object({
  lang: z.enum(LANGUAGE_CODES).default("en"),
  textScale: z
    .number()
    .refine((n): n is TextScale => (TEXT_SCALES as readonly number[]).includes(n))
    .default(1),
  highContrast: z.boolean().default(false),
});

/** Parse stored preferences (JSON string). Anything invalid -> defaults. */
export function parsePrefs(raw: string | null | undefined): Prefs {
  if (!raw) return { ...DEFAULT_PREFS };
  try {
    const res = schema.safeParse(JSON.parse(raw));
    return res.success ? (res.data as Prefs) : { ...DEFAULT_PREFS };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function stepTextScale(current: number, dir: 1 | -1): TextScale {
  const i = Math.max(0, (TEXT_SCALES as readonly number[]).indexOf(current));
  const next = Math.min(TEXT_SCALES.length - 1, Math.max(0, i + dir));
  return TEXT_SCALES[next];
}
