"use client";

import { LINKS } from "@/data/links";
import { Card, PageHeader } from "@/components/ui";
import { usePrefs } from "@/components/prefs-provider";

const COMPLEMENTS = [
  ["MC311", "The app prepares a request summary and hands off to MC311 to submit it. It never submits requests itself."],
  ["Monty", "“Ask Montgomery” opens Monty, the County's existing AI assistant. The app does not run a competing chatbot."],
  ["Alert Montgomery", "Official emergency alerts and sign-up stay with Alert Montgomery. The app links residents to it."],
  ["County Council", "Meeting cards link to the Council's official agendas, staff reports and live stream."],
  ["Open data portal", "Service pulse is designed to read the County's public MC311 Service Requests dataset."],
  ["Community Connect Portal", "The County's existing portal stays in place. In production, the app would link to it, not duplicate it."],
] as const;

export default function AboutPage() {
  const { t } = usePrefs();
  const links = Object.entries(LINKS);
  return (
    <div className="space-y-4">
      <PageHeader title={t("about.title")} back="/more" />

      <Card className="border-2 border-gold">
        <p className="text-[1.0625rem] font-bold">{t("about.disclaimer")}</p>
      </Card>

      <div lang="en" className="space-y-4">
      <Card labelledBy="h-what">
        <h2 id="h-what" className="mb-1 font-bold">
          What this is
        </h2>
        <p className="text-[0.9375rem]">
          A clickable concept for <strong>Connected Montgomery</strong>, the countywide resident app recommended by the County
          Executive&apos;s transition team: one place for County services, emergency alerts, community events, County Council
          meetings and 311, designed for residents who face language or accessibility barriers.
        </p>
      </Card>

      <Card labelledBy="h-complement">
        <h2 id="h-complement" className="mb-2 font-bold">
          It complements what the County already runs
        </h2>
        <dl className="space-y-2 text-[0.9375rem]">
          {COMPLEMENTS.map(([name, body]) => (
            <div key={name}>
              <dt className="font-bold">{name}</dt>
              <dd className="text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card labelledBy="h-sample">
        <h2 id="h-sample" className="mb-1 font-bold">
          What is sample content
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-[0.9375rem]">
          <li>All alerts, Council meetings and events shown are made up for the demo.</li>
          <li>The trash-day result uses an invented schedule. Real days come from the County&apos;s lookup.</li>
          <li>Service pulse is the exception: it shows real totals from the County&apos;s MC311 open data, retrieved December 17, 2026.</li>
          <li>Translations of app text are machine-drafted and need review by a County translator.</li>
          <li>No data leaves your device. Photos are previewed locally and never uploaded.</li>
        </ul>
      </Card>

      <Card labelledBy="h-sources">
        <h2 id="h-sources" className="mb-2 font-bold">
          Official links used (checked 2026-12-17)
        </h2>
        <ul className="space-y-2 text-[0.875rem]">
          {links.map(([id, l]) => (
            <li key={id} className="break-words">
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-link underline underline-offset-2">
                {l.title}
                <span className="sr-only"> {t("common.opensNew")}</span>
              </a>
              {l.needsVerification && (
                <span className="ml-2 rounded bg-gold px-1.5 py-0.5 text-[0.75rem] font-bold text-ink">Needs verification</span>
              )}
            </li>
          ))}
        </ul>
      </Card>
      </div>
    </div>
  );
}
