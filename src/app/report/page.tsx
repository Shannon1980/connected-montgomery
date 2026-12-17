"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LINKS } from "@/data/links";
import { DEMO_NOW } from "@/data/sample-content";
import { REPORT_CATEGORIES, buildReportSummary, handoffFor, validateReport, type ReportDraft } from "@/lib/report";
import type { StringKey } from "@/lib/i18n";
import { Card, OfficialLink, PageHeader, PhoneLink } from "@/components/ui";
import { IconCamera, IconCheck, IconCopy, IconInfo } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";

type Errors = Partial<Record<"category" | "location" | "description", StringKey>>;

export default function ReportPage() {
  const { t } = usePrefs();
  const ids = { cat: useId(), loc: useId(), locHint: useId(), desc: useId(), photo: useId(), photoHint: useId() };

  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<{ name: string; url: string } | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<ReportDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => () => {
    if (photo) URL.revokeObjectURL(photo.url);
  }, [photo]);

  useEffect(() => {
    if (draft) summaryRef.current?.focus();
  }, [draft]);

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhoto({ name: file.name, url: URL.createObjectURL(file) });
  }

  function removePhoto() {
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = validateReport({ category, location, description, photoName: photo?.name });
    if (!res.ok) {
      setErrors(res.errors);
      const first = (["category", "location", "description"] as const).find((f) => res.errors[f]);
      const target = first === "category" ? ids.cat : first === "location" ? ids.loc : ids.desc;
      document.getElementById(target)?.focus();
      return;
    }
    setErrors({});
    setDraft(res.value);
    setCopied(false);
  }

  if (draft) {
    const summary = buildReportSummary(draft, DEMO_NOW);
    const handoff = handoffFor(draft.category);
    return (
      <div className="space-y-4">
        <PageHeader title={t("report.title")} />
        <Notice />
        <Card>
          <h2 ref={summaryRef} tabIndex={-1} className="mb-2 text-[1.125rem] font-bold focus:outline-none">
            {t("report.summaryTitle")}
          </h2>
          <pre lang="en" className="whitespace-pre-wrap break-words rounded-xl bg-surface-2 p-3 font-sans text-[1rem]">
            {summary}
          </pre>
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo.url} alt={`Photo to attach: ${photo.name}`} className="mt-3 max-h-48 w-full rounded-xl object-cover" />
          )}
          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(summary);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-brand px-4 font-semibold text-link dark:border-link"
            >
              {copied ? <IconCheck size={20} /> : <IconCopy size={20} />}
              <span aria-live="polite">{copied ? t("report.copied") : t("report.copy")}</span>
            </button>
            <OfficialLink link={handoff} variant="button">
              {t("report.continue")}
            </OfficialLink>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="min-h-12 w-full rounded-xl px-4 font-semibold text-link underline underline-offset-4"
            >
              {t("report.edit")}
            </button>
          </div>
          <p className="mt-2 text-[0.875rem] text-muted">Hands off to: {handoff.title}</p>
        </Card>
        <Card>
          <p className="text-muted">{t("common.call311")}</p>
          <PhoneLink number="311" label="In the County" />
          <PhoneLink number="240-777-0311" label="From anywhere" />
          <OfficialLink link={LINKS.mc311Status} />
        </Card>
      </div>
    );
  }

  const err = (k: keyof Errors) => (errors[k] ? `${k}-err` : undefined);

  return (
    <div className="space-y-4">
      <PageHeader title={t("report.title")} intro={t("report.intro")} />
      <Notice />
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor={ids.cat} className="mb-1 block font-semibold">
            {t("report.category")}
          </label>
          <select
            id={ids.cat}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-invalid={!!errors.category || undefined}
            aria-describedby={err("category")}
            className="min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-text"
          >
            <option value="">{t("report.choose")}</option>
            {REPORT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <FieldError id="category-err" k={errors.category} />
          {category === "pothole" && (
            <p className="mt-1 text-[0.875rem] text-muted">
              Numbered state routes (like Rt. 355) are handled by the Maryland State Highway Administration: 301.513.7300.
            </p>
          )}
        </div>

        <div>
          <label htmlFor={ids.loc} className="mb-1 block font-semibold">
            {t("report.location")}
          </label>
          <p id={ids.locHint} className="mb-1 text-[0.875rem] text-muted">
            {t("report.locationHint")}
          </p>
          <input
            id={ids.loc}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-invalid={!!errors.location || undefined}
            aria-describedby={[ids.locHint, err("location")].filter(Boolean).join(" ")}
            autoComplete="street-address"
            className="min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-text"
          />
          <FieldError id="location-err" k={errors.location} />
        </div>

        <div>
          <span id={ids.photo} className="mb-1 block font-semibold">
            {t("report.photo")}
          </span>
          <p id={ids.photoHint} className="mb-1 text-[0.875rem] text-muted">
            {t("report.photoNote")}
          </p>
          {photo ? (
            <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt={`Selected photo: ${photo.name}`} className="h-16 w-16 rounded-lg object-cover" />
              <p className="min-w-0 flex-1 truncate text-[0.9375rem]">{photo.name}</p>
              <button type="button" onClick={removePhoto} className="min-h-11 rounded-lg px-3 font-semibold text-link underline">
                {t("report.removePhoto")}
              </button>
            </div>
          ) : (
            <label className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line bg-surface px-3 font-semibold text-link focus-within:outline focus-within:outline-3 focus-within:outline-gold">
              <IconCamera size={20} />
              <span>{t("report.photo")}</span>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={onPhoto}
                aria-labelledby={ids.photo}
                aria-describedby={ids.photoHint}
                className="sr-only"
              />
            </label>
          )}
        </div>

        <div>
          <label htmlFor={ids.desc} className="mb-1 block font-semibold">
            {t("report.description")}
          </label>
          <textarea
            id={ids.desc}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            maxLength={2000}
            aria-invalid={!!errors.description || undefined}
            aria-describedby={err("description")}
            className="w-full rounded-xl border-2 border-line bg-surface p-3 text-text"
          />
          <FieldError id="description-err" k={errors.description} />
        </div>

        <button type="submit" className="min-h-12 w-full rounded-xl bg-brand px-4 font-semibold text-white hover:bg-brand-strong">
          {t("report.review")}
        </button>
      </form>
    </div>
  );
}

function Notice() {
  const { t } = usePrefs();
  return (
    <p className="flex gap-2 rounded-xl border-2 border-gold bg-surface p-3 text-[0.9375rem] font-semibold" role="note">
      <IconInfo size={20} className="mt-0.5 shrink-0" />
      <span>{t("report.notice")}</span>
    </p>
  );
}

function FieldError({ id, k }: { id: string; k?: StringKey }) {
  const { t } = usePrefs();
  if (!k) return null;
  return (
    <p id={id} className="mt-1 font-semibold text-coral">
      {t(k)}
    </p>
  );
}
