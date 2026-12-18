"use client";

import Link from "next/link";
import { LINKS } from "@/data/links";
import { Card, OfficialLink, PageHeader, PhoneLink } from "@/components/ui";
import { IconChat, IconChevron } from "@/components/icons";
import { usePrefs } from "@/components/prefs-provider";

export default function AskPage() {
  const { t } = usePrefs();
  return (
    <div className="space-y-4">
      <PageHeader title={t("ask.title")} back="/more" />
      <Card className="bg-brand text-white">
        <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
          <IconChat size={28} />
        </span>
        <p className="text-[1.125rem]">{t("ask.body")}</p>
        <a
          href={LINKS.monty.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-gold px-4 text-center font-bold text-ink"
        >
          {t("ask.open")}
          <span className="sr-only"> {t("common.opensNew")}</span>
        </a>
      </Card>

      <Card labelledBy="h-how">
        <h2 id="h-how" className="mb-2 font-bold">
          How this would work
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-[0.9375rem]">
          <li>Connected Montgomery does not run its own chatbot. It opens the County&apos;s Monty page, where the Monty chat window starts.</li>
          <li>Monty replies in the language you start the conversation in. A production version could pass along the resident&apos;s chosen language, if the County&apos;s chat tool supports it.</li>
          <li>If Monty gains the ability to start MC311 requests, the app&apos;s Report flow would hand off to it as well.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="mb-1 font-bold">Prefer to talk to a person?</h2>
        <PhoneLink number="311" label="In the County" />
        <PhoneLink number="240-777-0311" label="From anywhere" />
        <Link href="/services" className="mt-1 flex min-h-11 items-center gap-1 font-semibold text-link">
          {t("services.title")} <IconChevron size={18} />
        </Link>
      </Card>
      <OfficialLink link={LINKS.mc311} />
    </div>
  );
}
