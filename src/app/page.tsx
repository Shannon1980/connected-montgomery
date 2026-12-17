"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LINKS } from "@/data/links";
import { DEMO_NOW, SAMPLE_ADDRESS, SAMPLE_ALERTS, SAMPLE_EVENTS, SAMPLE_MEETINGS } from "@/data/sample-content";
import { upcomingMeetings } from "@/lib/council";
import { nextCollectionDate, sampleCollectionDay } from "@/lib/trash";
import { Card, OfficialLink, PhoneLink, SampleBadge, SectionTitle } from "@/components/ui";
import { IconAlert, IconCalendar, IconCapitol, IconChart, IconChat, IconChevron, IconFlag, IconSearch, IconTrash } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";
import type { StringKey } from "@/lib/i18n";

export default function HomePage() {
  const { t, locale } = usePrefs();
  const latest = [...SAMPLE_ALERTS].sort((a, b) => Date.parse(b.issued) - Date.parse(a.issued))[0];
  const [meeting] = upcomingMeetings(SAMPLE_MEETINGS, DEMO_NOW, 1);
  const today = new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }).format(DEMO_NOW);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-muted">{today}</p>
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight">{t("home.greeting")}</h1>
      </div>

      {/* Latest alert */}
      <Card labelledBy="h-alert" className="border-l-4 border-l-gold">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h2 id="h-alert" className="flex items-center gap-2 text-[0.9375rem] font-bold uppercase tracking-wide text-muted">
            <IconAlert size={18} />
            {t("home.latestAlert")}
          </h2>
          <SampleBadge />
        </div>
        <div lang="en">
          <p className="text-[1.125rem] font-bold">{latest.title}</p>
          <p className="mt-1 text-muted">{latest.body}</p>
        </div>
        <Link href="/alerts" className="mt-1 inline-flex min-h-11 items-center gap-1 font-semibold text-link">
          {t("alerts.title")} <IconChevron size={18} />
        </Link>
      </Card>

      {/* Quick actions */}
      <section aria-labelledby="h-quick">
        <SectionTitle id="h-quick">{t("home.quick")}</SectionTitle>
        <ul className="grid grid-cols-2 gap-3">
          {(
            [
              { href: "/report", key: "report.title", Icon: IconFlag },
              { href: "/services", key: "services.title", Icon: IconSearch },
              { href: "/ask", key: "ask.title", Icon: IconChat },
              { href: "/pulse", key: "pulse.title", Icon: IconChart },
            ] as { href: string; key: StringKey; Icon: typeof IconFlag }[]
          ).map(({ href, key, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex min-h-[5.5rem] flex-col justify-between gap-2 rounded-2xl border border-line bg-surface p-3 font-semibold hover:border-brand"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon size={20} />
                </span>
                <span className="leading-snug">{t(key)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <TrashCard />

      {/* Next Council meeting */}
      {meeting && (
        <Card labelledBy="h-meeting">
          <div className="mb-1 flex items-center justify-between gap-2">
            <h2 id="h-meeting" className="flex items-center gap-2 text-[0.9375rem] font-bold uppercase tracking-wide text-muted">
              <IconCapitol size={18} />
              {t("home.nextMeeting")}
            </h2>
            <SampleBadge />
          </div>
          <p className="text-[1.125rem] font-bold" lang="en">{meeting.title}</p>
          <p className="text-muted">
            {new Intl.DateTimeFormat(locale, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York" }).format(new Date(meeting.start))}
            {" · "}
            {meeting.location}
          </p>
          <div className="mt-1 flex flex-wrap gap-x-4">
            <Link href="/council" className="inline-flex min-h-11 items-center gap-1 font-semibold text-link">
              {t("council.upcoming")} <IconChevron size={18} />
            </Link>
            <OfficialLink link={LINKS.councilMeetings}>{t("council.agendas")}</OfficialLink>
          </div>
        </Card>
      )}

      {/* Events */}
      <section aria-labelledby="h-events">
        <SectionTitle id="h-events" action={<SampleBadge />}>
          {t("home.events")}
        </SectionTitle>
        <ul className="space-y-2" lang="en">
          {SAMPLE_EVENTS.map((e) => (
            <li key={e.id} className="flex gap-3 rounded-2xl border border-line bg-surface p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-link">
                <IconCalendar size={20} />
              </span>
              <div>
                <p className="font-bold">{e.title}</p>
                <p className="text-[0.9375rem] text-muted">
                  {e.when} · {e.where}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <OfficialLink link={LINKS.countyCalendar} className="mt-1">
          {t("home.allEvents")}
        </OfficialLink>
      </section>

      <Card labelledBy="h-311" className="bg-brand-tint">
        <h2 id="h-311" className="font-bold">
          MC311
        </h2>
        <p className="text-muted">{t("common.call311")}</p>
        <div className="flex flex-col">
          <PhoneLink number="311" label="In the County" />
          <PhoneLink number="240-777-0311" label="From anywhere" />
        </div>
      </Card>
    </div>
  );
}

function TrashCard() {
  const { t, locale } = usePrefs();
  const inputId = useId();
  const hintId = useId();
  const [address, setAddress] = useState(SAMPLE_ADDRESS);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const day = sampleCollectionDay(address);
    if (day === null) {
      setError(true);
      setResult(null);
      return;
    }
    setError(false);
    const date = nextCollectionDate(day, DEMO_NOW);
    setResult(
      t("home.trashResult", {
        date: new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }).format(date),
      }),
    );
  }

  return (
    <Card labelledBy="h-trash">
      <div className="mb-1 flex items-center justify-between gap-2">
        <h2 id="h-trash" className="flex items-center gap-2 text-[0.9375rem] font-bold uppercase tracking-wide text-muted">
          <IconTrash size={18} />
          {t("home.trash")}
        </h2>
        <SampleBadge />
      </div>
      <p id={hintId} className="mb-2 text-[0.9375rem] text-muted">
        {t("home.trashHint")}
      </p>
      <form onSubmit={onSubmit} className="flex flex-col gap-2" noValidate>
        <label htmlFor={inputId} className="font-semibold">
          {t("home.address")}
        </label>
        <div className="flex gap-2">
          <input
            id={inputId}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            aria-describedby={hintId}
            aria-invalid={error || undefined}
            autoComplete="street-address"
            className="min-h-12 min-w-0 flex-1 rounded-xl border-2 border-line bg-surface px-3 text-text"
          />
          <button type="submit" className="min-h-12 rounded-xl bg-brand px-4 font-semibold text-white hover:bg-brand-strong">
            {t("home.check")}
          </button>
        </div>
      </form>
      <div aria-live="polite" className="mt-2 min-h-6">
        {error && <p className="font-semibold text-coral">{t("home.trashEmpty")}</p>}
        {result && <p className="text-[1.0625rem] font-bold">{result}</p>}
      </div>
      <OfficialLink link={LINKS.collectionDay}>{t("home.officialLookup")}</OfficialLink>
    </Card>
  );
}
