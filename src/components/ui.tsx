"use client";

import Link from "next/link";
import type { OfficialLink as OfficialLinkT } from "@/data/links";
import { IconBack, IconExternal, IconPhone } from "./icons";
import { usePrefs } from "./prefs-provider";

export function PageHeader({ title, back, intro }: { title: string; back?: string; intro?: string }) {
  const { t } = usePrefs();
  return (
    <div className="mb-4">
      {back && (
        <Link
          href={back}
          className="-ml-2 mb-1 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 font-semibold text-link"
        >
          <IconBack size={20} />
          {t("common.back")}
        </Link>
      )}
      <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight">{title}</h1>
      {intro && <p className="mt-1 text-muted">{intro}</p>}
    </div>
  );
}

export function Card({
  children,
  className = "",
  as: As = "section",
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div" | "article" | "li";
  labelledBy?: string;
}) {
  return (
    <As aria-labelledby={labelledBy} className={`rounded-2xl border border-line ${/\bbg-/.test(className) ? "" : "bg-surface"} p-4 shadow-[0_1px_2px_rgba(11,13,18,0.06)] ${className}`}>
      {children}
    </As>
  );
}

export function SampleBadge({ label }: { label?: string }) {
  const { t } = usePrefs();
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-gold px-2 py-0.5 text-[0.75rem] font-bold uppercase tracking-wide text-ink">
      {label ?? t("common.sample")}
    </span>
  );
}

/** External link to an official County page. Always opens in a new tab and says so to screen readers. */
export function OfficialLink({
  link,
  children,
  variant = "inline",
  className = "",
}: {
  link: OfficialLinkT;
  children?: React.ReactNode;
  variant?: "inline" | "button" | "secondary" | "row";
  className?: string;
}) {
  const { t } = usePrefs();
  const base =
    variant === "button"
      ? "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-center font-semibold text-white hover:bg-brand-strong"
      : variant === "secondary"
        ? "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-brand px-4 py-3 text-center font-semibold text-link dark:border-link"
        : variant === "row"
          ? "flex min-h-11 items-center justify-between gap-3 font-semibold text-link"
          : "inline-flex min-h-11 items-center gap-1 font-semibold text-link underline decoration-1 underline-offset-4";
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer" className={`${base} ${className}`}>
      <span>{children ?? link.title}</span>
      <IconExternal size={18} className="shrink-0" />
      <span className="sr-only"> {t("common.opensNew")}</span>
    </a>
  );
}

export function PhoneLink({ number, label }: { number: string; label: string }) {
  const tel = number.replace(/[^\d]/g, "");
  return (
    <a
      href={`tel:${tel}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-link"
      aria-label={`${label}: ${number}`}
    >
      <IconPhone size={18} className="shrink-0" />
      <span>
        {number} <span className="font-normal text-muted">· {label}</span>
      </span>
    </a>
  );
}

export function SectionTitle({ id, children, action }: { id?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-2">
      <h2 id={id} className="text-[1.125rem] font-bold">
        {children}
      </h2>
      {action}
    </div>
  );
}
