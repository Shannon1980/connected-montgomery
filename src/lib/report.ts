import { z } from "zod";
import { LINKS, type OfficialLink } from "@/data/links";
import type { StringKey } from "./i18n";

export const REPORT_CATEGORIES = [
  { id: "pothole", label: "Pothole or road damage", link: "potholes" },
  { id: "bulk-trash", label: "Bulk trash pickup", link: "bulkTrashRequest" },
  { id: "missed-collection", label: "Missed trash or recycling", link: "mc311AllServices" },
  { id: "streetlight", label: "Streetlight or traffic signal", link: "mc311AllServices" },
  { id: "tree", label: "Tree or limb problem", link: "mc311AllServices" },
  { id: "animal", label: "Animal concern", link: "mc311AllServices" },
  { id: "other", label: "Something else", link: "mc311AllServices" },
] as const satisfies readonly { id: string; label: string; link: keyof typeof LINKS }[];

export type ReportCategory = (typeof REPORT_CATEGORIES)[number]["id"];

const ids = REPORT_CATEGORIES.map((c) => c.id) as [ReportCategory, ...ReportCategory[]];

const schema = z.object({
  category: z.enum(ids),
  location: z.string().trim().min(3).max(200),
  description: z.string().trim().min(10).max(2000),
  photoName: z.string().optional(),
});

export type ReportDraft = z.infer<typeof schema>;
type Field = "category" | "location" | "description";

export type ValidationResult =
  | { ok: true; value: ReportDraft }
  | { ok: false; errors: Partial<Record<Field, StringKey>> };

const ERR: Record<Field, StringKey> = {
  category: "report.err.category",
  location: "report.err.location",
  description: "report.err.description",
};

export function validateReport(input: Record<string, unknown>): ValidationResult {
  const res = schema.safeParse(input);
  if (res.success) return { ok: true, value: res.data };
  const errors: Partial<Record<Field, StringKey>> = {};
  for (const issue of res.error.issues) {
    const f = issue.path[0] as Field;
    if (f in ERR) errors[f] = ERR[f];
  }
  return { ok: false, errors };
}

export function handoffFor(category: ReportCategory): OfficialLink {
  const c = REPORT_CATEGORIES.find((x) => x.id === category) ?? REPORT_CATEGORIES[REPORT_CATEGORIES.length - 1];
  return LINKS[c.link];
}

export function categoryLabel(category: ReportCategory): string {
  return REPORT_CATEGORIES.find((c) => c.id === category)?.label ?? category;
}

/** Plain-text summary a resident can paste into MC311 or read to a call taker. */
export function buildReportSummary(r: ReportDraft, now: Date): string {
  const lines = [
    `Request type: ${categoryLabel(r.category)}`,
    `Location: ${r.location.trim()}`,
    `What's wrong: ${r.description.trim()}`,
  ];
  if (r.photoName) lines.push(`Photo: ${r.photoName} (attach when submitting)`);
  lines.push(`Prepared: ${now.toISOString().slice(0, 10)} with the Connected Montgomery prototype`);
  return lines.join("\n");
}
