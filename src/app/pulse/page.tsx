"use client";

import { useMemo, useState } from "react";
import { LINKS } from "@/data/links";
import { DATASET } from "@/data/mc311-source";
import { countByCategory, countByMonth, filterRows, summarize, topN } from "@/lib/mc311";
import { HorizontalBars, MonthColumns } from "@/components/bar-chart";
import { Card, OfficialLink, PageHeader, SampleBadge } from "@/components/ui";
import { usePrefs } from "@/components/prefs-provider";

export default function PulsePage() {
  const { t, locale } = usePrefs();
  const [category, setCategory] = useState("");
  const allCats = useMemo(() => countByCategory(DATASET.rows).map((b) => b.label), []);
  const rows = useMemo(() => filterRows(DATASET.rows, { category: category || undefined }), [category]);
  const stats = summarize(rows);
  const byCat = topN(countByCategory(DATASET.rows), 8);
  const byMonth = countByMonth(rows);
  const monthFmt = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const fmtMonth = (m: string) => monthFmt.format(new Date(`${m}-15T00:00:00Z`));

  return (
    <div className="space-y-4">
      <PageHeader title={t("pulse.title")} back="/more" />
      <div className="flex flex-wrap items-center gap-2">
        {DATASET.kind === "sample" && <SampleBadge label="Sample data" />}
        <p className="text-[0.875rem] text-muted">{DATASET.label}</p>
      </div>

      <div>
        <label htmlFor="pulse-cat" className="mb-1 block font-semibold">
          Category
        </label>
        <select
          id="pulse-cat"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-text"
        >
          <option value="">{t("services.all")}</option>
          {allCats.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <dl className="grid grid-cols-3 gap-2" aria-live="polite">
        <Stat label={t("pulse.requests")} value={stats.total.toLocaleString(locale)} />
        <Stat label={t("pulse.open")} value={stats.open.toLocaleString(locale)} />
        <Stat label={t("pulse.median")} value={stats.medianDaysToClose === null ? "—" : String(stats.medianDaysToClose)} />
      </dl>

      <Card>
        <MonthColumns id="by-month" data={byMonth} caption={t("pulse.byMonth")} formatLabel={fmtMonth} />
      </Card>

      {!category && (
        <Card>
          <HorizontalBars id="by-cat" data={byCat} total={stats.total} caption={t("pulse.byCategory")} />
        </Card>
      )}

      <details className="rounded-2xl border border-line bg-surface p-4">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-link">{t("pulse.table")}</summary>
        <table className="mt-2 w-full text-left text-[0.9375rem]">
          <caption className="sr-only">{t("pulse.byMonth")}</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="py-1">Month</th>
              <th scope="col" className="py-1 text-right">Requests</th>
            </tr>
          </thead>
          <tbody>
            {byMonth.map((b) => (
              <tr key={b.label} className="border-b border-line">
                <td className="py-1">{b.label}</td>
                <td className="py-1 text-right tabular-nums">{b.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!category && (
          <table className="mt-4 w-full text-left text-[0.9375rem]">
            <caption className="sr-only">{t("pulse.byCategory")}</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-1">Category</th>
                <th scope="col" className="py-1 text-right">Requests</th>
              </tr>
            </thead>
            <tbody>
              {countByCategory(DATASET.rows).map((b) => (
                <tr key={b.label} className="border-b border-line">
                  <td className="py-1">{b.label}</td>
                  <td className="py-1 text-right tabular-nums">{b.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </details>

      <Card>
        <h2 className="font-bold">{t("pulse.source")}</h2>
        <p className="text-[0.9375rem] text-muted">
          The County publishes every MC311 service request as open data, updated daily. This screen is illustrative: it uses
          a small synthetic sample shaped like that dataset until a real extract is loaded with{" "}
          <code className="text-[0.875rem]">scripts/fetch-mc311.mjs</code>.
        </p>
        <OfficialLink link={LINKS.openDataMC311} />
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-3">
      <dt className="text-[0.8125rem] leading-tight text-muted">{label}</dt>
      <dd className="text-[1.5rem] font-bold tabular-nums">{value}</dd>
    </div>
  );
}
