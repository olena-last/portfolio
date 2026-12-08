import { useLocale, useTranslations } from "next-intl";
import BasicSection from "@/components/ui/BasicSection";
import { about } from "@/data/about";
import type { Locale } from "@/types";

export default function About() {
  const t = useTranslations("sections");
  const locale = useLocale() as Locale;

  return (
    <BasicSection id="about-section" number="01" title={t("about")} layout="sidebar">
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_200px] gap-8 md:gap-12">
        <div className="flex flex-col gap-6">
          <p className="text-lg md:text-xl text-foreground leading-relaxed">
            {about.lead[locale]}
          </p>

          <div className="flex flex-col gap-4 text-base text-text-secondary">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph[locale]}</p>
            ))}
          </div>
        </div>

        <div className="w-full aspect-4/5 bg-surface-muted rounded-md"></div>
      </div>
    </BasicSection>
  );
}