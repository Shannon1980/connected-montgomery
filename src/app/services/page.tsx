"use client";

import { useId, useMemo, useState } from "react";
import { LINKS } from "@/data/links";
import { CATEGORIES, SERVICES, type CategoryId } from "@/data/services";
import { searchServices } from "@/lib/search";
import { OfficialLink, PageHeader, PhoneLink } from "@/components/ui";
import { IconSearch } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";

export default function ServicesPage() {
  const { t, machineDrafted } = usePrefs();
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "">("");

  const results = useMemo(() => searchServices(query, SERVICES, { category: category || undefined }), [query, category]);
  const catLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

  return (
    <div>
      <PageHeader title={t("services.title")} />

      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-3">
        <label htmlFor={searchId} className="mb-1 block font-semibold">
          {t("services.search")}
        </label>
        <div className="relative">
          <IconSearch size={20} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("services.placeholder")}
            autoComplete="off"
            className="min-h-12 w-full rounded-xl border-2 border-line bg-surface pl-10 pr-3 text-text placeholder:text-muted"
          />
        </div>
      </form>

      <div role="group" aria-label="Categories" className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1">
        <Chip active={category === ""} onClick={() => setCategory("")}>
          {t("services.all")}
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c.id} active={category === c.id} onClick={() => setCategory(category === c.id ? "" : c.id)}>
            {c.label}
          </Chip>
        ))}
      </div>

      <p aria-live="polite" className="mb-2 text-[0.9375rem] font-semibold text-muted">
        {t("services.results", { count: results.length })}
      </p>
      {machineDrafted && <p className="mb-2 text-[0.875rem] text-muted">{t("services.englishOnly")}</p>}

      {results.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-4">
          <p className="font-semibold">{t("services.none")}</p>
          <PhoneLink number="311" label="MC311" />
          <OfficialLink link={LINKS.mc311AllServices} />
        </div>
      ) : (
        <ul className="space-y-2" lang="en">
          {results.map((s) => {
            const link = LINKS[s.linkId];
            const phones = link.phones;
            return (
              <li key={s.id} className="rounded-2xl border border-line bg-surface p-4">
                <p className="text-[0.8125rem] font-bold uppercase tracking-wide text-muted">{catLabel(s.category)}</p>
                <h2 className="text-[1.125rem] font-bold leading-snug">{s.title}</h2>
                <p className="mt-1 text-muted">{s.summary}</p>
                {phones && phones.length > 0 && (
                  <div className="mt-1 flex flex-col">
                    {phones.slice(0, 2).map((p) => (
                      <PhoneLink key={p.number + p.label} number={p.number} label={p.label} />
                    ))}
                  </div>
                )}
                <OfficialLink link={link}>{t("common.official")}</OfficialLink>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border-2 px-4 text-[0.9375rem] font-semibold ${
        active ? "border-brand bg-brand text-white" : "border-line bg-surface text-text hover:border-brand"
      }`}
    >
      {children}
    </button>
  );
}
