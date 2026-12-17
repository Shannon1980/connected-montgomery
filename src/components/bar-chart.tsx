"use client";

import type { Bucket } from "@/lib/mc311";

/**
 * Single-series bar charts built from plain HTML so they scale with the text-size
 * control and read well in high contrast. One color (no legend needed); values are
 * direct-labeled; each bar is focusable and shows a tooltip on hover/focus.
 */
export function HorizontalBars({ data, total, caption, id, locale }: { data: Bucket[]; total: number; caption: string; id: string; locale: string }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <figure aria-labelledby={`${id}-cap`}>
      <figcaption id={`${id}-cap`} className="mb-2 font-bold">
        {caption}
      </figcaption>
      <ul className="space-y-2">
        {data.map((d) => {
          const share = total ? Math.round((d.count / total) * 100) : 0;
          return (
            <li key={d.label} className="group relative">
              <div className="flex items-baseline justify-between gap-2 text-[0.9375rem]">
                <span className="min-w-0 truncate">{d.label}</span>
                <span className="font-semibold tabular-nums">{d.count.toLocaleString(locale)}</span>
              </div>
              <div
                tabIndex={0}
                role="img"
                aria-label={`${d.label}: ${d.count.toLocaleString(locale)} requests, ${share}% of total`}
                className="mt-0.5 h-3 w-full rounded-r bg-transparent"
              >
                <div className="h-3 rounded-r-[4px] bg-bar" style={{ width: `${Math.max(1.5, (d.count / max) * 100)}%` }} />
              </div>
              <span
                role="presentation"
                className="pointer-events-none absolute -top-8 right-0 z-10 hidden rounded-lg bg-ink px-2 py-1 text-[0.8125rem] font-semibold text-white shadow group-focus-within:block group-hover:block"
              >
                {d.count.toLocaleString(locale)} · {share}%
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

export function MonthColumns({ data, caption, id, formatLabel, locale }: { data: Bucket[]; caption: string; id: string; formatLabel: (m: string) => string; locale: string }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  // Five-digit counts do not fit above narrow phone columns; exact values are in the tooltip and table.
  const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });
  const short = (n: number) => (max >= 10_000 ? compact.format(n) : n.toLocaleString(locale));
  return (
    <figure aria-labelledby={`${id}-cap`}>
      <figcaption id={`${id}-cap`} className="mb-2 font-bold">
        {caption}
      </figcaption>
      {/* Scrolls inside the card when large text makes the labels wider than the screen. */}
      <div className="overflow-x-auto pt-2">
        <div className="flex min-w-max">
          {data.map((d) => (
            <div key={d.label} className="flex-1">
              <div className="group relative flex h-40 flex-col items-center justify-end border-b border-line px-[2px]">
                <span className="mb-1 whitespace-nowrap text-[0.8125rem] font-semibold tabular-nums">{short(d.count)}</span>
                <div
                  tabIndex={0}
                  role="img"
                  aria-label={`${formatLabel(d.label)}: ${d.count.toLocaleString(locale)} requests`}
                  className="w-[70%] max-w-10 rounded-t-[4px] bg-bar"
                  style={{ height: `${(d.count / max) * 75}%` }}
                />
                <span
                  role="presentation"
                  className="pointer-events-none absolute -top-2 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-[0.8125rem] font-semibold text-white shadow group-focus-within:block group-hover:block"
                >
                  {d.count.toLocaleString(locale)}
                </span>
              </div>
              <span className="mt-1 block whitespace-nowrap px-[2px] text-center text-[0.8125rem] text-muted">{formatLabel(d.label)}</span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
