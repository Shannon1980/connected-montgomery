#!/usr/bin/env node
// Download the County's open "MC311 Service Requests" dataset and write a trimmed
// JSON the prototype's "Service pulse" screen will use instead of the sample.
//
//   node scripts/fetch-mc311.mjs            # newest 20,000 rows
//   node scripts/fetch-mc311.mjs --max 5000
//
// Requires internet access to data.montgomerycountymd.gov. The full CSV covers
// requests since 2012 and is large; it is streamed and parsed in one pass.
// To go back to sample data, reset src/data/mc311-live.json to
//   { "generatedAt": null, "source": null, "rows": [] }

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import Papa from "papaparse";
import { detectColumns, normalizeRow, trimRows } from "./mc311-transform.mjs";

const SOURCE = "https://data.montgomerycountymd.gov/api/views/xtyh-brr2/rows.csv?accessType=DOWNLOAD";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "mc311-live.json");

const maxArg = process.argv.indexOf("--max");
const MAX = maxArg > -1 ? Number(process.argv[maxArg + 1]) : 20000;

async function main() {
  console.log(`Downloading ${SOURCE} ...`);
  const res = await fetch(SOURCE);
  if (!res.ok) throw new Error(`Download failed: HTTP ${res.status}`);
  const csv = await res.text();
  console.log(`Downloaded ${(csv.length / 1e6).toFixed(1)} MB. Parsing ...`);

  const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
  const headers = parsed.meta.fields ?? [];
  const cols = detectColumns(headers);
  console.log("Detected columns:", cols);
  if (!cols.created || !cols.category) {
    throw new Error(`Could not find created-date/category columns. Headers were: ${headers.join(", ")}`);
  }

  const rows = trimRows(parsed.data.map((r) => normalizeRow(r, cols)), MAX);
  const out = { generatedAt: new Date().toISOString(), source: SOURCE, columns: cols, rows };
  await writeFile(OUT, JSON.stringify(out));
  console.log(`Wrote ${rows.length} rows to ${OUT}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
