"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGUAGES } from "@/lib/i18n";
import { IconBell, IconFlag, IconGlobe, IconGrid, IconHome, IconMore, LogoMark } from "./icons";
import { usePrefs } from "./prefs-provider";

const TABS = [
  { href: "/", key: "nav.home", Icon: IconHome },
  { href: "/services", key: "nav.services", Icon: IconGrid },
  { href: "/report", key: "nav.report", Icon: IconFlag },
  { href: "/alerts", key: "nav.alerts", Icon: IconBell },
  { href: "/more", key: "nav.more", Icon: IconMore },
] as const;

const MORE_ROUTES = ["/more", "/council", "/ask", "/pulse", "/access", "/about"];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/more") return MORE_ROUTES.some((r) => pathname.startsWith(r));
  return pathname.startsWith(href);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t, prefs, machineDrafted } = usePrefs();
  const pathname = usePathname() ?? "/";
  const langName = LANGUAGES.find((l) => l.code === prefs.lang)?.nativeName ?? "English";

  return (
    <div className="flex min-h-dvh items-stretch justify-center md:items-center md:gap-12 md:px-6 md:py-6">
      <DesktopPitch />
      <div
        className="relative flex h-dvh w-full flex-col overflow-hidden bg-surface-2 md:h-[min(880px,calc(100dvh-3rem))] md:w-[400px] md:shrink-0 md:rounded-[2.25rem] md:border-[10px] md:border-ink md:shadow-2xl dark:md:border-[#2b3342]"
      >
        <a
          href="#main"
          className="sr-only-focusable absolute left-2 top-2 z-50 rounded-lg bg-gold px-3 py-2 font-bold text-ink"
        >
          {t("app.skip")}
        </a>
        <header className="shrink-0 bg-brand text-white">
          <div className="flex items-center gap-3 px-4 pb-2 pt-3">
            <Link href="/" className="flex min-h-11 flex-1 items-center gap-2 rounded-lg" aria-label={`${t("app.name")} — ${t("nav.home")}`}>
              <LogoMark size={30} />
              <span className="text-[1.125rem] font-bold leading-tight">{t("app.name")}</span>
            </Link>
            <Link
              href="/access"
              className="flex min-h-11 min-w-11 items-center gap-1.5 rounded-lg px-2 text-[0.9375rem] font-semibold hover:bg-white/10"
              aria-label={`${t("access.title")}: ${langName}`}
            >
              <IconGlobe size={20} />
              <span lang={prefs.lang}>{langName}</span>
            </Link>
          </div>
          <p className="border-t border-white/15 bg-brand-strong px-4 py-1 text-[0.8125rem] font-semibold">
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold align-middle" aria-hidden="true" />
            {t("app.banner")}
            {machineDrafted && <span className="block font-normal opacity-90">{t("access.machine")}</span>}
          </p>
        </header>

        <main id="main" tabIndex={-1} className="flex-1 overflow-y-auto overscroll-contain px-4 pb-6 pt-4 focus:outline-none">
          {children}
          <footer className="mt-8 border-t border-line pt-4 text-[0.8125rem] text-muted">
            <p>{t("about.disclaimer")}</p>
            <Link href="/about" className="mt-1 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
              {t("about.title")}
            </Link>
          </footer>
        </main>

        <nav aria-label={t("nav.label")} className="shrink-0 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]">
          <ul className="grid grid-cols-5">
            {TABS.map(({ href, key, Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[0.75rem] font-semibold ${
                      active ? "text-link" : "text-muted hover:text-text"
                    }`}
                  >
                    <span className={`flex h-7 w-12 items-center justify-center rounded-full ${active ? "bg-brand-tint" : ""}`}>
                      <Icon size={22} />
                    </span>
                    <span className="max-w-full truncate">{t(key)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/** Desktop-only side panel that frames the phone prototype for a demo audience. */
function DesktopPitch() {
  return (
    <aside className="hidden max-w-md lg:block" aria-label="About this demo">
      <p className="text-[0.875rem] font-bold uppercase tracking-widest text-link">Concept prototype</p>
      <h2 className="mt-2 text-[2.5rem] font-bold leading-[1.1] tracking-tight">Connected Montgomery</h2>
      <p className="mt-4 text-[1.125rem] text-muted">
        One front door for County services, emergency alerts, Council meetings and 311 — built to work for residents in
        their own language, at any text size.
      </p>
      <ul className="mt-6 space-y-3 text-[1rem]">
        {[
          "Hands off to the County's existing tools — MC311, Monty and Alert Montgomery — instead of replacing them.",
          "Plain-language service search that understands words like “pothole” and “bulk trash”.",
          "Seven languages, text sizing and high-contrast mode built in.",
        ].map((s) => (
          <li key={s} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[0.875rem] text-muted">
        Concept prototype by Vorentoe. Not an official Montgomery County product. Sample content.
      </p>
    </aside>
  );
}
