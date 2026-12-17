"use client";

import Link from "next/link";
import { LINKS } from "@/data/links";
import type { StringKey } from "@/lib/i18n";
import { Card, OfficialLink, PageHeader, PhoneLink } from "@/components/ui";
import { IconAccess, IconCapitol, IconChart, IconChat, IconChevron, IconInfo } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";

const ITEMS: { href: string; key: StringKey; Icon: typeof IconChat }[] = [
  { href: "/council", key: "council.title", Icon: IconCapitol },
  { href: "/ask", key: "ask.title", Icon: IconChat },
  { href: "/pulse", key: "pulse.title", Icon: IconChart },
  { href: "/access", key: "access.title", Icon: IconAccess },
  { href: "/about", key: "about.title", Icon: IconInfo },
];

export default function MorePage() {
  const { t } = usePrefs();
  return (
    <div className="space-y-4">
      <PageHeader title={t("more.title")} />
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {ITEMS.map(({ href, key, Icon }) => (
          <li key={href}>
            <Link href={href} className="flex min-h-14 items-center gap-3 px-4 py-2 font-semibold hover:bg-surface-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-tint text-link">
                <Icon size={20} />
              </span>
              <span className="flex-1">{t(key)}</span>
              <IconChevron size={20} className="text-muted" />
            </Link>
          </li>
        ))}
      </ul>
      <Card labelledBy="h-mc311">
        <h2 id="h-mc311" className="font-bold">
          MC311
        </h2>
        <p className="text-muted">Monday–Friday, 7 a.m.–7 p.m.</p>
        <div className="flex flex-col">
          <PhoneLink number="311" label="In the County" />
          <PhoneLink number="240-777-0311" label="From anywhere" />
          <PhoneLink number="711" label="Maryland Relay (TTY)" />
        </div>
        <OfficialLink link={LINKS.mc311} />
      </Card>
      <p className="rounded-xl border-2 border-coral bg-surface p-3 font-semibold">
        In an emergency, call <a href="tel:911" className="text-coral underline">911</a>.
      </p>
    </div>
  );
}
