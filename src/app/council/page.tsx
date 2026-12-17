"use client";

import { LINKS } from "@/data/links";
import { DEMO_NOW, SAMPLE_MEETINGS } from "@/data/sample-content";
import { upcomingMeetings } from "@/lib/council";
import { Card, OfficialLink, PageHeader, SampleBadge } from "@/components/ui";
import { usePrefs } from "@/components/prefs-provider";

export default function CouncilPage() {
  const { t, locale } = usePrefs();
  const meetings = upcomingMeetings(SAMPLE_MEETINGS, DEMO_NOW);
  const day = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "America/New_York" });
  const time = new Intl.DateTimeFormat(locale, { weekday: "short", hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });

  return (
    <div className="space-y-4">
      <PageHeader title={t("council.title")} back="/more" />
      <div className="grid gap-2">
        <OfficialLink link={LINKS.councilMeetings} variant="button">
          {t("council.agendas")}
        </OfficialLink>
        <OfficialLink link={LINKS.councilLive} variant="secondary">
          {t("council.live")}
        </OfficialLink>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-[1.125rem] font-bold">{t("council.upcoming")}</h2>
        <SampleBadge />
      </div>
      <ul className="space-y-3">
        {meetings.map((m) => {
          const d = new Date(m.start);
          return (
            <Card as="li" key={m.id} className="flex gap-4">
              <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-tint py-2 text-center">
                <span className="text-[0.9375rem] font-bold leading-tight text-link">{day.format(d)}</span>
              </div>
              <div className="min-w-0" lang="en">
                <p className="text-[0.8125rem] font-bold uppercase tracking-wide text-muted">{m.body}</p>
                <h3 className="font-bold leading-snug">{m.title}</h3>
                <p className="text-[0.9375rem] text-muted">
                  {time.format(d)} · {m.location}
                </p>
                <ul className="mt-1 list-disc pl-5 text-[0.9375rem]">
                  {m.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </Card>
          );
        })}
      </ul>
      <p className="text-[0.875rem] text-muted">
        Staff reports are usually posted three business days before a meeting, and video is usually available within 24 hours
        (per the Council&apos;s meetings page).
      </p>
    </div>
  );
}
