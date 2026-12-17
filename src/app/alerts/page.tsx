"use client";

import { LINKS } from "@/data/links";
import { SAMPLE_ALERTS } from "@/data/sample-content";
import { sortAlerts, type Severity } from "@/lib/alerts";
import { Card, OfficialLink, PageHeader, SampleBadge } from "@/components/ui";
import { IconAlert, IconBell, IconInfo } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";

const STYLE: Record<Severity, string> = {
  emergency: "border-l-coral bg-coral-tint",
  warning: "border-l-gold bg-surface",
  info: "border-l-brand bg-surface dark:border-l-link",
};

export default function AlertsPage() {
  const { t, locale } = usePrefs();
  const fmt = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });

  return (
    <div className="space-y-4">
      <PageHeader title={t("alerts.title")} />

      <Card className="bg-brand text-white" labelledBy="h-signup">
        <div className="flex items-start gap-3">
          <IconBell size={28} className="shrink-0" />
          <div>
            <h2 id="h-signup" className="text-[1.125rem] font-bold">
              {t("alerts.signup")}
            </h2>
            <p className="mt-1 opacity-95">{t("alerts.signupBody")}</p>
          </div>
        </div>
        <a
          href={LINKS.alertMontgomery.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-gold px-4 font-bold text-ink"
        >
          {t("alerts.signup")}
          <span className="sr-only"> {t("common.opensNew")}</span>
        </a>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-[1.125rem] font-bold">{t("home.latestAlert")}</h2>
        <SampleBadge />
      </div>
      <ul className="space-y-3">
        {sortAlerts(SAMPLE_ALERTS).map((a) => (
          <li key={a.id} className={`rounded-2xl border border-line border-l-4 p-4 ${STYLE[a.severity]}`}>
            <p className="flex items-center gap-2 text-[0.875rem] font-bold uppercase tracking-wide">
              {a.severity === "info" ? <IconInfo size={18} /> : <IconAlert size={18} className={a.severity === "emergency" ? "text-coral" : ""} />}
              <span className={a.severity === "emergency" ? "text-coral" : ""}>{t(`alerts.${a.severity}`)}</span>
              <span className="font-normal normal-case tracking-normal text-muted">· {fmt.format(new Date(a.issued))}</span>
            </p>
            <h3 className="mt-1 text-[1.0625rem] font-bold" lang="en">
              {a.title}
            </h3>
            <p className="mt-1 text-muted" lang="en">
              {a.body}
            </p>
          </li>
        ))}
      </ul>
      <OfficialLink link={LINKS.alertMontgomery} />
    </div>
  );
}
