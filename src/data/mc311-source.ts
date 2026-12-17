import type { MC311Row } from "@/lib/mc311";
import live from "./mc311-live.json";
import { MC311_SAMPLE, SAMPLE_LABEL } from "./mc311-sample";

export type LiveFile = { generatedAt: string | null; rows: MC311Row[] };

export type Dataset = { kind: "live" | "sample"; label: string; rows: MC311Row[] };

/** Prefer real data written by scripts/fetch-mc311.mjs; otherwise the labeled sample. */
export function pickDataset(liveFile: LiveFile, sample: MC311Row[]): Dataset {
  if (liveFile.rows.length > 0) {
    return {
      kind: "live",
      label: `MC311 Service Requests, County open data (downloaded ${liveFile.generatedAt?.slice(0, 10) ?? "unknown date"})`,
      rows: liveFile.rows,
    };
  }
  return { kind: "sample", label: SAMPLE_LABEL, rows: sample };
}

export const DATASET: Dataset = pickDataset(live as unknown as LiveFile, MC311_SAMPLE);
