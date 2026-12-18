"use client";

import { LANGUAGES } from "@/lib/i18n";
import { TEXT_SCALES, stepTextScale } from "@/lib/prefs";
import { LINKS } from "@/data/links";
import { Card, OfficialLink, PageHeader } from "@/components/ui";
import { IconCheck } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";

export default function AccessPage() {
  const { t, prefs, setLang, setTextScale, setHighContrast, machineDrafted } = usePrefs();
  const pct = Math.round(prefs.textScale * 100);

  return (
    <div className="space-y-4">
      <PageHeader title={t("access.title")} back="/more" />

      <Card>
        <fieldset>
          <legend className="mb-2 text-[1.125rem] font-bold">{t("access.language")}</legend>
          <div className="grid gap-2">
            {LANGUAGES.map((l) => {
              const checked = prefs.lang === l.code;
              return (
                <label
                  key={l.code}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3 focus-within:outline focus-within:outline-3 focus-within:outline-gold ${
                    checked ? "border-brand bg-brand-tint dark:border-link" : "border-line"
                  }`}
                >
                  <input
                    type="radio"
                    name="lang"
                    value={l.code}
                    checked={checked}
                    onChange={() => setLang(l.code)}
                    className="sr-only"
                  />
                  <span lang={l.code} className="shrink-0 text-[1.0625rem] font-semibold">
                    {l.nativeName}
                  </span>
                  <span className="min-w-0 flex-1 text-right text-[0.875rem] text-muted">{l.englishName}</span>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full ${checked ? "bg-brand text-white" : "border-2 border-line"}`} aria-hidden="true">
                    {checked && <IconCheck size={16} />}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {machineDrafted && (
          <p className="mt-3 rounded-xl border-2 border-gold p-3 text-[0.9375rem] font-semibold" role="note">
            {t("access.machine")}
          </p>
        )}
        <p className="mt-2 text-[0.875rem] text-muted">
          MC311 also offers phone interpretation in over 150 languages. <OfficialLink link={LINKS.mc311}>MC311</OfficialLink>{" "}
          <OfficialLink link={LINKS.languagePolicy}>County website translation notice</OfficialLink>
        </p>
      </Card>

      <Card labelledBy="h-size">
        <h2 id="h-size" className="mb-2 text-[1.125rem] font-bold">
          {t("access.textSize")}
        </h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTextScale(stepTextScale(prefs.textScale, -1))}
            disabled={prefs.textScale === TEXT_SCALES[0]}
            aria-label={t("access.smaller")}
            className="flex min-h-12 min-w-12 items-center justify-center rounded-xl border-2 border-line text-[1rem] font-bold disabled:opacity-40"
          >
            A−
          </button>
          <output aria-live="polite" className="flex-1 text-center text-[1.25rem] font-bold tabular-nums">
            {pct}%
          </output>
          <button
            type="button"
            onClick={() => setTextScale(stepTextScale(prefs.textScale, 1))}
            disabled={prefs.textScale === TEXT_SCALES[TEXT_SCALES.length - 1]}
            aria-label={t("access.larger")}
            className="flex min-h-12 min-w-12 items-center justify-center rounded-xl border-2 border-line text-[1.25rem] font-bold disabled:opacity-40"
          >
            A+
          </button>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between gap-3">
          <span id="hc-label" className="text-[1.125rem] font-bold">
            {t("access.contrast")}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.highContrast}
            aria-labelledby="hc-label"
            onClick={() => setHighContrast(!prefs.highContrast)}
            className={`relative h-8 w-14 shrink-0 rounded-full border-2 ${prefs.highContrast ? "border-brand bg-brand" : "border-line bg-surface-2"}`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-[left] ${prefs.highContrast ? "left-[1.6rem]" : "left-0.5"}`}
              style={{ outline: "1px solid #0b0d12" }}
            />
          </button>
        </div>
      </Card>

      <p className="text-[0.875rem] text-muted">
        Built with landmarks, labeled inputs, visible focus and 44-pixel touch targets. Your settings stay on this device.
      </p>
    </div>
  );
}
