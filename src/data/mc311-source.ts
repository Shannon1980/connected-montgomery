import type { OfficialLink } from "@/data/links";
import { buildTotals, type MC311Totals } from "@/lib/mc311";
import live from "./mc311-live.json";
import { MC311_SAMPLE, SAMPLE_LABEL } from "./mc311-sample";

export type LiveFile = { generatedAt: string | null; totals: MC311Totals | null };

export type Dataset =
  | { kind: "live"; retrievedAt: string; totals: MC311Totals }
  | { kind: "sample"; label: string; totals: MC311Totals };

/** Prefer real totals written by scripts/fetch-mc311.mjs; otherwise the labeled sample. */
export function pickDataset(file: LiveFile): Dataset {
  if (file.totals && file.generatedAt) return { kind: "live", retrievedAt: file.generatedAt, totals: file.totals };
  return { kind: "sample", label: SAMPLE_LABEL, totals: buildTotals(MC311_SAMPLE, "2026-06-01", "2026-11-30") };
}

export const DATASET: Dataset = pickDataset(live as LiveFile);

/** The public view the totals come from. The parent dataset (xtyh-brr2) asks for a login. */
export const MC311_VIEW_LINK: OfficialLink = {
  url: "https://data.montgomerycountymd.gov/d/jrcn-in39",
  title: "MC311 Service Requests (County open data)",
  sourceUrl: "https://data.montgomerycountymd.gov/d/jrcn-in39",
  retrievedDate: "2026-12-17",
};
