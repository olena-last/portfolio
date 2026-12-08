"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels = { en: "EN", ko: "KR", uk: "UA" } as const;

export default function LanguageSwitcher() {
  const current = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <ul aria-label={t("languageSwitcher")} className="flex gap-2 text-sm">
      {routing.locales.map((locale) => (
        <li key={locale}>
          <Link
            href={pathname}
            locale={locale}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            className={locale === current ? "font-semibold" : "text-text-secondary"}
          >
            {labels[locale]}
          </Link>
        </li>
      ))}
    </ul>
  );
}