#!/usr/bin/env node
// Build the totals behind the "Service pulse" screen from the County's MC311 open data.
//
//   node scripts/fetch-mc311.mjs                                     # last 6 full months + this month so far
//   node scripts/fetch-mc311.mjs --from 2026-06-01 --to 2026-12-16   # opened dates, inclusive
//   node scripts/fetch-mc311.mjs --from ... --to ... --file rows.csv # reuse a CSV already downloaded
//   node scripts/fetch-mc311.mjs ... --out totals.json               # write somewhere else
//
// Needs Node 22.18+ (it imports a .ts file) and internet access. It reads three fields
// (opened, closed, area) for the date range only, about 20 MB for six months, recounts
// them, and stops without writing if any count differs from the portal's own.
// To go back to sample data, reset src/data/mc311-live.json to
//   { "generatedAt": null, "totals": null }

import { readFile, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import Papa from "papaparse";
import { buildTotals } from "../src/lib/mc311.ts";
import { checkColumns, compareWithPortal, FIELDS, monthsBefore, normalizeRow, toISODate } from "./mc311-transform.mjs";

// The County's public view of its MC311 Service Requests dataset. The dataset itself
// (xtyh-brr2) has needed a login since at least 2026-12-17.
const PORTAL = "https://data.montgomerycountymd.gov";
const VIEW = "jrcn-in39";
const MAX_ROWS = 1_000_000;

const { values: args } = parseArgs({
  options: { from: { type: "string" }, to: { type: "string" }, file: { type: "string" }, out: { type: "string" } },
});

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(300_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res;
}
const query = (format, soql) => get(`${PORTAL}/resource/${VIEW}.${format}?${new URLSearchParams({ $query: soql })}`);

async function main() {
  const meta = await (await get(`${PORTAL}/api/views/${VIEW}.json`)).json();
  checkColumns(meta.columns ?? []);
  console.log("Columns:", FIELDS);

  const [{ newest }] = await (await query("json", "select max(created) as newest")).json();
  const to = args.to ?? toISODate(newest);
  const from = args.from ?? monthsBefore(to, 6);
  for (const d of [from, to]) if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error(`Use YYYY-MM-DD dates, not "${d}".`);
  if (from > to) throw new Error(`--from ${from} is after --to ${to}.`);
  if (to > toISODate(newest)) throw new Error(`The portal's newest request is from ${toISODate(newest)}, before --to ${to}.`);
  const where = `where created between '${from}T00:00:00' and '${to}T23:59:59.999'`;

  console.log(`${args.file ? `Reading ${args.file}` : "Downloading"}: requests opened ${from} to ${to} ...`);
  const csv = args.file
    ? await readFile(args.file, "utf8")
    : await (await query("csv", `select ${Object.keys(FIELDS).join(", ")} ${where} limit ${MAX_ROWS}`)).text();
  const generatedAt = (args.file ? (await stat(args.file)).mtime : new Date()).toISOString();
  const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
  if (parsed.errors.length) throw new Error(`CSV problem: ${parsed.errors[0].message}`);
  const totals = buildTotals(parsed.data.map(normalizeRow), from, to);
  console.log(`Counted ${totals.total} requests (${(csv.length / 1e6).toFixed(1)} MB) in ${totals.categories.length} areas.`);

  const portal = await (
    await query(
      "json",
      `select date_trunc_ym(created) as m, sr_area, count(*) as n, count(closed) as closed ${where} group by m, sr_area limit 50000`,
    )
  ).json();
  const { cells, differences } = compareWithPortal(totals, portal);
  if (differences.length) {
    throw new Error(`${differences.length} of ${cells} counts differ from the portal. Nothing written.\n${differences.slice(0, 20).join("\n")}`);
  }
  console.log(`All ${cells} counts match the portal's own.`);

  const out = args.out ?? fileURLToPath(new URL("../src/data/mc311-live.json", import.meta.url));
  await writeFile(out, JSON.stringify({ generatedAt, source: `${PORTAL}/d/${VIEW}`, totals }) + "\n");
  console.log(`Wrote ${out}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
