"use client";

import { useMemo, useState } from "react";
import { DATASET, MC311_VIEW_LINK } from "@/data/mc311-source";
import { categoryBuckets, partialMonths, topN, viewTotals } from "@/lib/mc311";
import { HorizontalBars, MonthColumns } from "@/components/bar-chart";
import { Card, OfficialLink, PageHeader, SampleBadge } from "@/components/ui";
import { usePrefs } from "@/components/prefs-provider";

const { totals } = DATASET;
const BUCKETS = categoryBuckets(totals);
const CATEGORY_OPTIONS = BUCKETS.map((b) => b.label).sort((a, b) => a.localeCompare(b));
const PARTIAL = partialMonths(totals.from, totals.to);

// The notes on this screen are English only, so their dates are too.
const longDate = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const onDay = (iso: string) => longDate.format(new Date(`${iso}T00:00:00Z`));
const RANGE = `${onDay(totals.from)} to ${onDay(totals.to)}`;
const RETRIEVED =
  DATASET.kind === "live" &&
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/New_York" }).format(new Date(DATASET.retrievedAt));

export default function PulsePage() {
  const { t, locale } = usePrefs();
  const [category, setCategory] = useState("");
  const stats = useMemo(() => viewTotals(totals, category || undefined), [category]);
  const byCat = topN(BUCKETS, 8);
  const { byMonth } = stats;
  const num = (n: number) => n.toLocaleString(locale);
  const monthFmt = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const fmtMonth = (m: string) =>
    monthFmt.format(new Date(`${m}-15T00:00:00Z`)) + (PARTIAL.some((p) => p.month === m) ? "*" : "");
  const partialNote = PARTIAL.length > 0 && (
    <p className="mt-2 text-[0.875rem] text-muted" lang="en">
      {PARTIAL.map((p) => `* Partial month: ${onDay(p.from)} to ${onDay(p.to)} only.`).join(" ")}
    </p>
  );

  return (
    <div className="space-y-4">
      <PageHeader title={t("pulse.title")} back="/more" />
      {DATASET.kind === "sample" ? (
        <div className="flex flex-wrap items-center gap-2">
          <SampleBadge label="Sample data" />
          <p className="text-[0.875rem] text-muted">{DATASET.label}</p>
        </div>
      ) : (
        <p className="text-[0.9375rem] text-muted" lang="en">
          Real data from Montgomery County&apos;s open data portal: MC311 requests opened {RANGE}. Retrieved {RETRIEVED}.
        </p>
      )}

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
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <dl className="grid grid-cols-[repeat(auto-fit,minmax(6.25rem,1fr))] gap-2" aria-live="polite">
        <Stat label={t("pulse.requests")} value={num(stats.total)} />
        <Stat label={t("pulse.open")} value={num(stats.open)} />
        <Stat label={t("pulse.median")} value={stats.medianDays === null ? "—" : num(stats.medianDays)} />
      </dl>
      {stats.medianDays === 0 && (
        <p className="text-[0.875rem] text-muted" lang="en">
          A median of 0 days means at least half of the closed requests were closed the day they were opened.
        </p>
      )}

      <Card>
        <MonthColumns id="by-month" data={byMonth} caption={t("pulse.byMonth")} formatLabel={fmtMonth} locale={locale} />
        {partialNote}
      </Card>

      {!category && (
        <Card>
          <HorizontalBars id="by-cat" data={byCat} total={stats.total} caption={t("pulse.byCategory")} locale={locale} />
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
                <td className="py-1">{fmtMonth(b.label)} {b.label.slice(0, 4)}</td>
                <td className="py-1 text-right tabular-nums">{num(b.count)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {partialNote}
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
              {BUCKETS.map((b) => (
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
        {DATASET.kind === "live" ? (
          <div className="space-y-2 text-[0.9375rem] text-muted" lang="en">
            <p>
              Counts come from the County&apos;s public view of its MC311 Service Requests dataset, retrieved {RETRIEVED}. They
              are a snapshot and do not update in the app. &ldquo;Still open&rdquo; is as of that date.
            </p>
            <p>
              The data covers everything MC311 logged as a service request, including questions and dropped calls, not only repair requests.
              Categories are the County&apos;s own &ldquo;Area&rdquo; names. &ldquo;CSC&rdquo; is the MC311 Customer Service
              Center, and most of its requests are hang-ups or dropped calls.
            </p>
            <p>
              Days to close are calendar days, for closed requests only. A category with many requests still open can look
              faster than it is.
            </p>
          </div>
        ) : (
          <p className="text-[0.9375rem] text-muted">
            The County publishes MC311 service requests as open data. This screen is illustrative: it uses a small synthetic
            sample shaped like that dataset until real totals are loaded with{" "}
            <code className="text-[0.875rem]">scripts/fetch-mc311.mjs</code>.
          </p>
        )}
        <OfficialLink link={MC311_VIEW_LINK} />
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-3">
      <dt className="text-[0.8125rem] leading-tight text-muted">{label}</dt>
      <dd className="text-[1.375rem] font-bold tabular-nums">{value}</dd>
    </div>
  );
}
